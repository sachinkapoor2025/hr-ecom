"use client";

import { getApiUrl } from "./env";
import { getOrCreateSessionId } from "./session";
import { attributionEventMetadata } from "./attribution-store";
import { EVENT_TYPES, type EventType, parseClientDevice } from "@hr-ecom/shared";

interface TrackPayload {
  type: EventType;
  path?: string;
  productSlug?: string;
  query?: string;
  resultCount?: number;
  value?: number;
  metadata?: Record<string, string>;
  /** Send right away (page views, purchases). */
  immediate?: boolean;
}

interface QueuedEvent extends TrackPayload {
  sessionId: string;
  referrer?: string;
  at: string;
  metadata: Record<string, string>;
}

const BATCH_SIZE = 8;
const FLUSH_DELAY_MS = 1200;

let queue: QueuedEvent[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;
let clientMeta: Record<string, string> | null = null;
let geoPromise: Promise<void> | null = null;
let pageEnteredAt = 0;
let currentPath = "";

function endpoint(): string {
  return `${getApiUrl()}/events`;
}

function applyGeoFields(data: Record<string, string | undefined>) {
  clientMeta = clientMeta ?? {};
  for (const key of ["country", "city", "region", "regionName"] as const) {
    const value = data[key];
    if (value) clientMeta[key] = value;
  }
}

/** Load city/state/country from /api/geo (CloudFront headers on Amplify). */
export function ensureVisitorGeo(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (clientMeta?.country && clientMeta?.city) return Promise.resolve();
  if (!geoPromise) {
    geoPromise = fetch("/api/geo", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === "object") {
          applyGeoFields(data as Record<string, string | undefined>);
        }
      })
      .catch(() => {
        /* analytics must never break UX */
      });
  }
  return geoPromise;
}

function getClientMetadata(): Record<string, string> {
  if (clientMeta) return clientMeta;
  clientMeta = {};
  try {
    clientMeta.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    clientMeta.locale = navigator.language;
    if (screen?.width) clientMeta.screen = `${screen.width}x${screen.height}`;
    if (typeof navigator !== "undefined" && navigator.userAgent) {
      const device = parseClientDevice(navigator.userAgent);
      clientMeta.userAgent = device.userAgent;
      clientMeta.deviceType = device.deviceType;
      clientMeta.browser = device.browser;
      clientMeta.os = device.os;
    }
  } catch {
    /* ignore */
  }
  return clientMeta;
}

/** Send everything queued right now (used on unload + when batch fills). */
export function flushEvents(): void {
  if (typeof window === "undefined" || queue.length === 0) return;
  const events = queue.map(({ immediate: _i, ...rest }) => rest);
  queue = [];
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }

  const body = JSON.stringify({ events });

  fetch(endpoint(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    /* analytics must never break UX */
  });
}

function scheduleFlush(immediate = false): void {
  if (queue.length >= BATCH_SIZE || immediate) {
    flushEvents();
    return;
  }
  if (timer) return;
  timer = setTimeout(() => {
    timer = null;
    flushEvents();
  }, FLUSH_DELAY_MS);
}

export function track(payload: TrackPayload): void {
  if (typeof window === "undefined") return;
  const sessionId = getOrCreateSessionId();
  if (!sessionId) return;

  queue.push({
    ...payload,
    sessionId,
    path: payload.path ?? window.location.pathname + window.location.search,
    referrer: document.referrer || undefined,
    at: new Date().toISOString(),
    metadata: {
      ...getClientMetadata(),
      ...attributionEventMetadata(),
      ...payload.metadata,
    },
  });

  scheduleFlush(payload.immediate);
}

/** Record time spent on the current page (called before navigation or tab close). */
export function trackPageLeave(path?: string): void {
  if (typeof window === "undefined" || !pageEnteredAt) return;
  const durationMs = Date.now() - pageEnteredAt;
  if (durationMs < 500) return;

  track({
    type: EVENT_TYPES.SESSION_PING,
    path: path ?? currentPath,
    metadata: { durationMs: String(durationMs) },
    immediate: true,
  });
}

/**
 * Heartbeat for engagement milestones (e.g. Discount of the Day shown after 10s).
 * Ensures admin visitor duration is at least `minDurationMs` when the event fires.
 */
export function trackSessionHeartbeat(
  reason: string,
  minDurationMs = 0,
  path?: string
): void {
  if (typeof window === "undefined") return;
  const elapsed = pageEnteredAt ? Date.now() - pageEnteredAt : minDurationMs;
  const durationMs = Math.max(elapsed, minDurationMs);
  if (durationMs < 500) return;

  track({
    type: EVENT_TYPES.SESSION_PING,
    path: path ?? currentPath ?? window.location.pathname,
    metadata: {
      durationMs: String(durationMs),
      reason,
      // Floor mode: admin duration should be at least this, not summed on top of leave pings
      durationMode: reason === "daily_deal_shown" ? "floor" : "add",
    },
    immediate: true,
  });
}

/**
 * Lightweight presence ping while the storefront tab is visible.
 * Powers admin live-visitors map (server upserts PRESENCE#LIVE with short TTL).
 */
export function trackLivePresence(): void {
  if (typeof window === "undefined") return;
  if (document.visibilityState === "hidden") return;
  const path = window.location.pathname + window.location.search;
  if (path.startsWith("/admin") || path.startsWith("/ses-email")) return;

  const elapsed = pageEnteredAt ? Date.now() - pageEnteredAt : 0;
  track({
    type: EVENT_TYPES.SESSION_PING,
    path,
    metadata: {
      durationMs: String(Math.max(elapsed, 1000)),
      reason: "live_presence",
      durationMode: "floor",
    },
    immediate: true,
  });
}

export function beginPageTiming(path?: string): void {
  if (typeof window === "undefined") return;
  currentPath = path ?? window.location.pathname + window.location.search;
  pageEnteredAt = Date.now();
}

const recentGa4 = new Map<string, number>();

function ga4Once(key: string, windowMs = 2000): boolean {
  const at = Date.now();
  const previous = recentGa4.get(key);
  if (previous && at - previous < windowMs) return false;
  recentGa4.set(key, at);
  return true;
}

type Ga4Item = {
  item_id: string;
  item_name?: string;
  price?: number;
  quantity?: number;
};

function pushGa4Event(
  name: string,
  params: Record<string, unknown>,
  dedupeKey?: string
): void {
  if (typeof window === "undefined") return;
  if (dedupeKey && !ga4Once(dedupeKey)) return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({ event: name, ecommerce: params });
    window.gtag?.("event", name, params);
  } catch {
    /* analytics must never break UX */
  }
}

function purchaseAlreadySent(orderId: string): boolean {
  const key = `ga4-purchase:${orderId}`;
  try {
    if (sessionStorage.getItem(key)) return true;
    sessionStorage.setItem(key, "1");
  } catch {
    return false;
  }
  return false;
}

export const trackPageView = (path?: string) => {
  getClientMetadata();
  track({ type: EVENT_TYPES.PAGE_VIEW, path, immediate: true });
  beginPageTiming(path);
};

export function trackProductView(product: {
  slug: string;
  name?: string;
  price?: number;
  currency?: string;
}): void {
  track({ type: EVENT_TYPES.PRODUCT_VIEW, productSlug: product.slug });
  const currency = product.currency === "INR" ? "INR" : "USD";
  pushGa4Event(
    "view_item",
    {
      currency,
      value: product.price,
      items: [{ item_id: product.slug, item_name: product.name, price: product.price, quantity: 1 }],
    },
    `view_item:${product.slug}`
  );
}

export const trackSearch = (query: string, resultCount: number) =>
  track({ type: EVENT_TYPES.SEARCH, query, resultCount });

export const trackCartAdd = (
  productSlug: string,
  value?: number,
  contact?: { name?: string; email?: string; phone?: string },
  item?: Ga4Item
) => {
  track({
    type: EVENT_TYPES.CART_ADD,
    productSlug,
    value,
    metadata: {
      ...(contact?.name?.trim() ? { name: contact.name.trim() } : {}),
      ...(contact?.email?.trim() ? { email: contact.email.trim() } : {}),
      ...(contact?.phone?.trim() ? { phone: contact.phone.trim() } : {}),
    },
    immediate: true,
  });
  pushGa4Event(
    "add_to_cart",
    {
      currency: "USD",
      value,
      items: [item ?? { item_id: productSlug, price: value, quantity: 1 }],
    },
    `add_to_cart:${productSlug}:${value ?? 0}`
  );
};

export const trackCartRemove = (productSlug: string) =>
  track({ type: EVENT_TYPES.CART_REMOVE, productSlug });

export const trackCheckoutStart = (value?: number, currency?: string) => {
  track({ type: EVENT_TYPES.CHECKOUT_START, value, immediate: true });
  pushGa4Event(
    "begin_checkout",
    { currency: currency === "INR" ? "INR" : "USD", value },
    "begin_checkout"
  );
};

export function trackAddPaymentInfo(value: number | undefined, currency: string, paymentType: string): void {
  pushGa4Event(
    "add_payment_info",
    {
      currency: currency === "INR" ? "INR" : "USD",
      value,
      payment_type: paymentType,
    },
    `add_payment_info:${paymentType}`
  );
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    gtagSendEvent?: (url: string) => boolean;
    fbq?: (...args: unknown[]) => void;
    uetq?: unknown[] & { push: (...args: unknown[]) => void };
  }
}

/** Fire purchase once per order to GA4, Google Ads, Meta, and Bing. */
function pushPurchaseToAdPixels(
  value: number,
  metadata?: Record<string, string>,
  items?: Ga4Item[]
): void {
  if (typeof window === "undefined") return;
  const transactionId = metadata?.orderId;

  const currency = metadata?.currency === "INR" ? "INR" : "USD";
  const payload = {
    value,
    currency,
    transaction_id: transactionId,
    items,
  };

  pushGa4Event("purchase", payload);
  try {
    window.gtag?.("event", "conversion_event_purchase_2", {
      value,
      currency,
      transaction_id: transactionId,
    });
  } catch {
    /* ignore */
  }
  try {
    window.fbq?.("track", "Purchase", { value, currency });
  } catch {
    /* ignore */
  }
  try {
    window.uetq?.push("event", "purchase", { revenue_value: value, currency });
  } catch {
    /* ignore */
  }
}

export const trackPurchase = (
  value?: number,
  metadata?: Record<string, string>,
  items?: Ga4Item[]
) => {
  if (metadata?.orderId && purchaseAlreadySent(metadata.orderId)) return;
  if (typeof value === "number" && Number.isFinite(value)) {
    pushPurchaseToAdPixels(value, metadata, items);
  }
  track({ type: EVENT_TYPES.PURCHASE, value, metadata, immediate: true });
};
