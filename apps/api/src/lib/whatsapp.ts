/**
 * Optional WhatsApp customer notifications (Meta Cloud API and/or Twilio).
 * Always additive — never blocks email or order flows. Skips quietly when
 * credentials / phone are missing.
 */

import { stripEmojis } from "@hr-ecom/shared";

export type WhatsAppSendResult = {
  ok: boolean;
  skipped?: boolean;
  provider?: "meta" | "twilio" | "deeplink";
  error?: string;
  /** Always useful for admin one-click send if API is unavailable. */
  deepLink: string;
  /** Provider message id (Meta wamid / Twilio SID). */
  messageId?: string;
  /** Provider delivery status when returned (e.g. queued, sent). */
  providerStatus?: string;
  /** Twilio sandbox/trial hit the 50-message daily cap (error 63038). */
  dailyLimit?: boolean;
};

const SITE = "UsaRakhi";
const SITE_URL = () => (process.env.SITE_URL ?? "https://www.usarakhi.com").replace(/\/$/, "");

function digitsOnly(phone: string): string {
  return phone.replace(/\D/g, "");
}

/** True when Meta or Twilio WhatsApp credentials are present. */
export function whatsappApiConfigured(): boolean {
  const metaToken = process.env.WHATSAPP_TOKEN?.trim() || process.env.META_WHATSAPP_TOKEN?.trim();
  const metaPhone =
    process.env.WHATSAPP_PHONE_NUMBER_ID?.trim() || process.env.META_WHATSAPP_PHONE_NUMBER_ID?.trim();
  const twilio =
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
    process.env.TWILIO_AUTH_TOKEN?.trim() &&
    process.env.TWILIO_WHATSAPP_FROM?.trim();
  return Boolean((metaToken && metaPhone) || twilio);
}

/** Build wa.me URL with pre-filled message. */
export function buildWhatsAppDeepLink(phone: string, message: string): string {
  const digits = digitsOnly(phone);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function formatExpiryEt(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/New_York",
  });
}

export function abandonedCouponWhatsAppMessage(input: {
  code: string;
  discountPercent: number;
  expiresAt: string;
  checkoutUrl?: string;
  confirmedSale?: boolean;
}): string {
  const expiry = formatExpiryEt(input.expiresAt);
  const url = input.checkoutUrl ?? `${SITE_URL()}/checkout`;
  if (input.confirmedSale) {
    return `Hi! This is ${SITE}. Thanks for confirming your order — use code ${input.code} for ${input.discountPercent}% off (Confirmed sale). Valid until ${expiry} (ET). Checkout: ${url}`;
  }
  return `Hi! This is ${SITE}. Complete your Rakhi order with ${input.discountPercent}% off using code ${input.code}. Valid until ${expiry} (ET). Checkout: ${url}`;
}

export function welcomeCouponWhatsAppMessage(input: {
  code: string;
  discountPercent: number;
  expiresAt: string;
}): string {
  const expiry = formatExpiryEt(input.expiresAt);
  return `Hi! You spun Discount of the Day at ${SITE}.

Your code: ${input.code}
Discount: ${input.discountPercent}% off
Valid until: ${expiry} (ET)

Checkout: ${SITE_URL()}/checkout
Shop: ${SITE_URL()}/products`;
}

export function abandonedCartWhatsAppMessage(input: {
  name?: string;
  couponCode: string;
  discountPercent: number;
  expiresAt?: string;
  reminder: 1 | 2;
}): string {
  const hi = input.name ? `Hi ${input.name}` : "Hi";
  const expiry = input.expiresAt ? ` Valid until ${formatExpiryEt(input.expiresAt)} (ET).` : "";
  const nudge =
    input.reminder === 1
      ? "You left Rakhis in your cart."
      : "Still thinking it over? Your cart is waiting.";
  return `${hi}! ${nudge}

Use code ${input.couponCode} for ${input.discountPercent}% off.${expiry}

Cart: ${SITE_URL()}/cart
Checkout: ${SITE_URL()}/checkout

— ${SITE}`;
}

export function orderPaidWhatsAppMessage(input: {
  name?: string;
  orderId: string;
  totalLabel: string;
}): string {
  const hi = input.name ? `Hi ${input.name}` : "Hi";
  const shortId = input.orderId.slice(0, 8).toUpperCase();
  return stripEmojis(`${hi}! Payment received for your ${SITE} order #${shortId}.

Total: ${input.totalLabel}
Track: ${SITE_URL()}/orders/${input.orderId}

We deliver to all 50 US states in 5–7 business days after dispatch.`);
}

export function orderStatusWhatsAppMessage(input: {
  name?: string;
  orderId: string;
  status: string;
  totalLabel?: string;
  carrier?: string;
  trackingNumber?: string;
}): string | null {
  const hi = input.name ? `Hi ${input.name}` : "Hi";
  const shortId = input.orderId.slice(0, 8).toUpperCase();
  const orderUrl = `${SITE_URL()}/orders/${input.orderId}`;
  const total = input.totalLabel ? `\nTotal: ${input.totalLabel}` : "";

  let message: string | null;
  switch (input.status) {
    case "paid":
      return orderPaidWhatsAppMessage({
        name: input.name,
        orderId: input.orderId,
        totalLabel: input.totalLabel ?? "",
      });
    case "accepted":
      message = `${hi}! We've accepted your Rakhi order #${shortId}.${total}\n\nTrack: ${orderUrl}`;
      break;
    case "on_hold":
      message = `${hi}! Order #${shortId} is temporarily on hold while we review it.${total}\n\nWe'll update you soon. ${orderUrl}`;
      break;
    case "processing":
      message = `${hi}! Order #${shortId} is being packed at our warehouse.${total}\n\nTrack: ${orderUrl}`;
      break;
    case "shipped": {
      const track = [
        input.carrier ? `Carrier: ${input.carrier}` : null,
        input.trackingNumber ? `Tracking: ${input.trackingNumber}` : null,
      ]
        .filter(Boolean)
        .join("\n");
      message = `${hi}! Your Rakhi order #${shortId} has shipped!\n${track || "Tracking will appear on your order page shortly."}${total}\n\nTrack: ${orderUrl}`;
      break;
    }
    case "delivered":
      message = `${hi}! Order #${shortId} is marked delivered. We hope your brother loves his Rakhi!\n\n${orderUrl}`;
      break;
    case "complete":
      message = `${hi}! Order #${shortId} is complete. Thank you for celebrating with ${SITE}.\n\nLeave a review: ${SITE_URL()}/reviews`;
      break;
    case "cancelled":
      message = `${hi}! Order #${shortId} has been cancelled.${total}\n\nQuestions? Reply here or visit ${orderUrl}`;
      break;
    case "refunded":
      message = `${hi}! A refund for order #${shortId} has been processed.${total}\n\nIt may take a few business days to appear. ${orderUrl}`;
      break;
    default:
      message = null;
  }
  return message ? stripEmojis(message) : null;
}

export function pendingPaymentWhatsAppMessage(input: {
  name?: string;
  orderId: string;
  totalLabel: string;
}): string {
  const hi = input.name ? `Hi ${input.name}` : "Hi";
  const shortId = input.orderId.slice(0, 8).toUpperCase();
  return `${hi}! Friendly reminder — your ${SITE} order #${shortId} is still waiting for payment.

Total: ${input.totalLabel}
Pay here: ${SITE_URL()}/orders/${input.orderId}

Complete payment so we can pack and ship for Raksha Bandhan.`;
}

export function reviewRequestWhatsAppMessage(input: {
  name?: string;
  orderId: string;
  orderNumber?: string;
  websiteReviewUrl?: string;
  googleReviewUrl?: string;
}): string {
  const hi = input.name ? `Hi ${input.name}` : "Hi";
  const ref = (input.orderNumber ?? input.orderId.slice(0, 8)).toUpperCase();
  const siteReview = input.websiteReviewUrl ?? `${SITE_URL()}/reviews`;
  const googleLine = input.googleReviewUrl?.trim()
    ? `\nReview us on Google: ${input.googleReviewUrl.trim()}`
    : "";
  return stripEmojis(`${hi}! Thank you — your ${SITE} order ${ref} is delivered.

Leave a review: ${siteReview}${googleLine}

We hope your brother loved his Rakhi.`);
}

export function contactAckWhatsAppMessage(input: { name?: string }): string {
  const hi = input.name ? `Hi ${input.name}` : "Hi";
  return `${hi}! Thanks for contacting ${SITE}. We received your message and will reply soon (usually within 24 hours).

For urgent help, keep chatting here or email order@usarakhi.com.`;
}

async function sendViaMeta(toDigits: string, body: string): Promise<Omit<WhatsAppSendResult, "deepLink">> {
  const token = process.env.WHATSAPP_TOKEN?.trim() || process.env.META_WHATSAPP_TOKEN?.trim();
  const phoneNumberId =
    process.env.WHATSAPP_PHONE_NUMBER_ID?.trim() || process.env.META_WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (!token || !phoneNumberId) {
    return { ok: false, skipped: true, error: "Meta WhatsApp not configured" };
  }

  const template = process.env.WHATSAPP_TEMPLATE_NAME?.trim();
  const payload = template
    ? {
        messaging_product: "whatsapp",
        to: toDigits,
        type: "template",
        template: {
          name: template,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG?.trim() || "en" },
          components: [
            {
              type: "body",
              parameters: [{ type: "text", text: body.slice(0, 1024) }],
            },
          ],
        },
      }
    : {
        messaging_product: "whatsapp",
        to: toDigits,
        type: "text",
        text: { preview_url: true, body: body.slice(0, 4096) },
      };

  const res = await fetch(`https://graph.facebook.com/v19.0/${phoneNumberId}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    // Free-form text outside the 24h window is the usual coupon failure mode.
    if (!template && (text.includes("131047") || text.includes("470") || /outside.*window/i.test(text))) {
      return {
        ok: false,
        provider: "meta",
        error:
          "Meta WhatsApp: cannot send free-form text outside the 24h customer window. " +
          "Set an approved WHATSAPP_TEMPLATE_NAME or use Twilio (TWILIO_*).",
      };
    }
    return { ok: false, provider: "meta", error: `Meta WhatsApp ${res.status}: ${text.slice(0, 300)}` };
  }
  const apiResponse = (await res.json().catch(() => ({}))) as {
    messages?: Array<{ id?: string; message_status?: string }>;
  };
  const messageId = apiResponse.messages?.[0]?.id;
  const providerStatus = apiResponse.messages?.[0]?.message_status || "accepted";
  return { ok: true, provider: "meta", messageId, providerStatus };
}

/** Normalize Twilio WhatsApp From → `whatsapp:+E164` (strip spaces/dashes). */
function twilioWhatsAppFromAddress(raw: string): string {
  const trimmed = raw.trim();
  const withoutPrefix = trimmed.replace(/^whatsapp:/i, "").trim();
  const digits = withoutPrefix.replace(/\D/g, "");
  if (!digits) return trimmed.startsWith("whatsapp:") ? trimmed : `whatsapp:${trimmed}`;
  return `whatsapp:+${digits}`;
}

/** In-process skip after Twilio 63038 so a cron burst does not keep hitting the cap. */
let twilioDailyLimitUntilMs = 0;

function twilioDailyLimitActive(): boolean {
  return Date.now() < twilioDailyLimitUntilMs;
}

function markTwilioDailyLimit(): void {
  const now = new Date();
  twilioDailyLimitUntilMs = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
    0,
    5,
    0
  );
}

export function isTwilioDailyLimitError(code?: number, message?: string): boolean {
  if (code === 63038) return true;
  return /63038|50 daily messages limit/i.test(message ?? "");
}

const TWILIO_DAILY_LIMIT_MESSAGE =
  "Twilio 63038: Account exceeded the 50 daily WhatsApp messages limit (sandbox/trial cap). " +
  "This is retryable — the cap typically resets at midnight UTC, or upgrade the Twilio WhatsApp sender off sandbox. " +
  "Meta Cloud API is used as fallback when WHATSAPP_TOKEN is configured.";

/** Shown to admins. The long Twilio explanation stays in logs. */
const TWILIO_DAILY_LIMIT_CLIENT_ERROR =
  "Twilio WhatsApp sandbox daily limit reached (63038, 50 messages). Use the WhatsApp link to send this code.";

function friendlyTwilioError(status: number, body: string): string {
  try {
    const parsed = JSON.parse(body) as { code?: number; message?: string };
    if (parsed.code === 63007) {
      return (
        "Twilio 63007: From number is not a WhatsApp sender on this Twilio account. " +
        "Register +919266467887 under Twilio Console → Messaging → Senders → WhatsApp " +
        "(status ONLINE), or for testing set TWILIO_WHATSAPP_FROM to the Sandbox number " +
        "whatsapp:+14155238886 and join the sandbox from the recipient phone."
      );
    }
    if (isTwilioDailyLimitError(parsed.code, parsed.message)) {
      return TWILIO_DAILY_LIMIT_MESSAGE;
    }
    if (parsed.code && parsed.message) {
      return `Twilio ${parsed.code}: ${parsed.message}`;
    }
  } catch {
    /* use raw body */
  }
  if (isTwilioDailyLimitError(undefined, body)) return TWILIO_DAILY_LIMIT_MESSAGE;
  return `Twilio ${status}: ${body.slice(0, 300)}`;
}

async function sendViaTwilio(toDigits: string, body: string): Promise<Omit<WhatsAppSendResult, "deepLink">> {
  const sid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const token = process.env.TWILIO_AUTH_TOKEN?.trim();
  const fromRaw = process.env.TWILIO_WHATSAPP_FROM?.trim(); // e.g. whatsapp:+14155238886
  if (!sid || !token || !fromRaw) {
    return { ok: false, skipped: true, error: "Twilio WhatsApp not configured" };
  }

  const from = twilioWhatsAppFromAddress(fromRaw);
  const params = new URLSearchParams({
    From: from,
    To: `whatsapp:+${toDigits}`,
    Body: body.slice(0, 1600),
  });

  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });
  const raw = await res.text().catch(() => "");
  let apiResponse: {
    sid?: string;
    status?: string;
    code?: number;
    message?: string;
    error_code?: number | string;
    error_message?: string;
  } = {};
  try {
    apiResponse = raw ? (JSON.parse(raw) as typeof apiResponse) : {};
  } catch {
    apiResponse = {};
  }

  const errorCode =
    typeof apiResponse.error_code === "number"
      ? apiResponse.error_code
      : typeof apiResponse.error_code === "string"
        ? Number(apiResponse.error_code)
        : apiResponse.code;
  const errorMessage = apiResponse.error_message || apiResponse.message || raw;

  if (!res.ok) {
    const error = friendlyTwilioError(res.status, raw || errorMessage);
    if (isTwilioDailyLimitError(errorCode, error)) markTwilioDailyLimit();
    return { ok: false, provider: "twilio", error };
  }

  // HTTP 2xx with a SID can still mean the WhatsApp channel rejected the message (quota).
  if (
    isTwilioDailyLimitError(errorCode, errorMessage) ||
    apiResponse.status === "failed" ||
    apiResponse.status === "undelivered"
  ) {
    const error = isTwilioDailyLimitError(errorCode, errorMessage)
      ? TWILIO_DAILY_LIMIT_MESSAGE
      : `Twilio message ${apiResponse.status ?? "failed"}: ${String(errorMessage).slice(0, 300)}`;
    if (isTwilioDailyLimitError(errorCode, errorMessage)) markTwilioDailyLimit();
    return {
      ok: false,
      provider: "twilio",
      error,
      messageId: apiResponse.sid,
      providerStatus: apiResponse.status,
    };
  }

  return {
    ok: true,
    provider: "twilio",
    messageId: apiResponse.sid,
    providerStatus: apiResponse.status,
  };
}

type WhatsAppProvider = "meta" | "twilio";

/**
 * Send WhatsApp when a provider is configured; always returns a deep link fallback.
 *
 * Tries Meta and Twilio. On API failure of one, falls through to the other
 * (previously Meta errors short-circuited and never attempted Twilio).
 *
 * Prefer Twilio for business-initiated outreach (coupons) — Meta free-form
 * text only works inside the 24h customer-care window unless a template is set.
 */
export async function sendWhatsAppMessage(input: {
  phone: string;
  message: string;
  /** Provider order. Default: Twilio first when no Meta template; else Meta first. */
  prefer?: WhatsAppProvider;
}): Promise<WhatsAppSendResult> {
  const deepLink = buildWhatsAppDeepLink(input.phone, input.message);
  const toDigits = digitsOnly(input.phone);
  if (toDigits.length < 7) {
    return { ok: false, deepLink, error: "Invalid phone number" };
  }

  const metaTemplate = Boolean(process.env.WHATSAPP_TEMPLATE_NAME?.trim());
  const prefer: WhatsAppProvider =
    input.prefer ?? (metaTemplate ? "meta" : "twilio");
  // After Twilio 63038, try Meta first so remaining messages in this run can still send.
  const order: WhatsAppProvider[] = twilioDailyLimitActive()
    ? ["meta", "twilio"]
    : prefer === "twilio"
      ? ["twilio", "meta"]
      : ["meta", "twilio"];

  try {
    const errors: string[] = [];

    for (const provider of order) {
      if (provider === "twilio" && twilioDailyLimitActive()) {
        errors.push(`twilio: ${TWILIO_DAILY_LIMIT_MESSAGE}`);
        continue;
      }

      const result =
        provider === "meta"
          ? await sendViaMeta(toDigits, input.message)
          : await sendViaTwilio(toDigits, input.message);

      if (result.ok) return { ...result, deepLink };
      if (result.skipped) continue;
      if (result.error) {
        if (isTwilioDailyLimitError(undefined, result.error)) markTwilioDailyLimit();
        errors.push(`${provider}: ${result.error}`);
        console.error("WhatsApp provider failed, trying next", {
          provider,
          error: result.error,
        });
      }
    }

    if (errors.length > 0) {
      const dailyLimit = errors.some((entry) => isTwilioDailyLimitError(undefined, entry));
      const onlyDailyLimit = errors.every((entry) => isTwilioDailyLimitError(undefined, entry));
      return {
        ok: false,
        deepLink,
        provider: onlyDailyLimit ? "deeplink" : order[0],
        dailyLimit,
        error: onlyDailyLimit ? TWILIO_DAILY_LIMIT_CLIENT_ERROR : errors.join(" | "),
      };
    }

    return {
      ok: false,
      skipped: true,
      provider: "deeplink",
      deepLink,
      error: "No WhatsApp API credentials — use deep link",
    };
  } catch (err) {
    return {
      ok: false,
      deepLink,
      error: err instanceof Error ? err.message : "WhatsApp send failed",
    };
  }
}

/**
 * Fire-and-forget customer WhatsApp. Never throws.
 * Skips when phone missing or APIs not configured (email remains primary).
 */
export async function notifyCustomerWhatsApp(input: {
  phone?: string | null;
  message: string | null | undefined;
  context?: string;
}): Promise<WhatsAppSendResult | null> {
  const phone = input.phone?.trim();
  const rawMessage = input.message?.trim();
  const isOrderNotify =
    input.context === "order-paid" || Boolean(input.context?.startsWith("order-status-"));
  const message = rawMessage && isOrderNotify ? stripEmojis(rawMessage).trim() : rawMessage;
  if (!phone || !message) return null;
  if (!whatsappApiConfigured()) return null;

  try {
    const result = await sendWhatsAppMessage({ phone, message });
    if (!result.ok && !result.skipped) {
      console.error("WhatsApp notify failed", {
        context: input.context,
        error: result.error,
        provider: result.provider,
      });
    } else if (result.ok) {
      console.log("WhatsApp notify sent", {
        context: input.context,
        provider: result.provider,
      });
    }
    return result;
  } catch (err) {
    console.error("WhatsApp notify exception", {
      context: input.context,
      error: err instanceof Error ? err.message : err,
    });
    return null;
  }
}
