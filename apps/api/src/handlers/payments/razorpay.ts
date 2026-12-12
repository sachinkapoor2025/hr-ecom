import crypto from "crypto";
import Razorpay from "razorpay";
import type { Order } from "@hr-ecom/shared";
import { ORDER_STATUS, isOrderPaymentSettled, orderKeys } from "@hr-ecom/shared";
import type { APIGatewayProxyEventV2 } from "aws-lambda";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import { ok, badRequest, serverError, unauthorized, notFound, forbidden } from "../../lib/response";
import { getAuth, getSessionId, getUserOrSessionKey, requireAdmin } from "../../lib/auth";
import { markOrderPaid, getOrderById } from "../orders";
import { isLoadTestMode } from "../../lib/load-test";
import { razorpayPaymentSignature, razorpaySignaturesMatch } from "./razorpay-signature";
import { docClient, ORDERS_TABLE } from "../../lib/db";

function getRazorpayCredentials() {
  const keyId = process.env.RAZORPAY_KEY_ID || process.env.RAZOR_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET || process.env.RAZOR_KEY_SECRET;
  return { keyId, keySecret };
}

function getRazorpay(): Razorpay | null {
  const { keyId, keySecret } = getRazorpayCredentials();
  if (!keyId || !keySecret) return null;
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

export async function createRazorpayOrder(order: Order) {
  const { keyId } = getRazorpayCredentials();
  const publishableKeyId = keyId ?? "rzp_dev_key";

  if (isLoadTestMode()) {
    return {
      razorpayOrderId: `order_loadtest_${order.orderId}`,
      keyId: publishableKeyId,
      qrImageUrl: undefined as string | undefined,
      qrId: undefined as string | undefined,
    };
  }

  const razorpay = getRazorpay();
  if (!razorpay) {
    throw new Error(
      "Razorpay is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET on the API."
    );
  }

  let rpOrder: { id: string };
  try {
    rpOrder = await razorpay.orders.create({
      amount: Math.round(order.total * 100),
      currency: order.currency,
      receipt: order.orderId,
      notes: { orderId: order.orderId },
    });
  } catch (err) {
    const description =
      err && typeof err === "object" && "error" in err
        ? String((err as { error?: { description?: string } }).error?.description ?? "")
        : "";
    console.error("Razorpay order create failed", description || (err instanceof Error ? err.message : "unknown"));
    throw new Error("Razorpay could not start this payment. Please try again or pay with Stripe.");
  }

  let qrImageUrl: string | undefined;
  let qrId: string | undefined;

  if (order.currency === "INR") {
    try {
      const qr = await razorpay.qrCode.create({
        type: "upi_qr",
        name: `UsaRakhi ${order.orderId.slice(0, 8)}`,
        usage: "single_use",
        fixed_amount: true,
        payment_amount: Math.round(order.total * 100),
        description: `Order ${order.orderId.slice(0, 8)}`,
        notes: { orderId: order.orderId },
      });
      qrImageUrl = qr.image_url;
      qrId = qr.id;
    } catch (err) {
      console.error("Razorpay QR create failed:", err);
    }
  }

  return {
    razorpayOrderId: rpOrder.id,
    keyId: publishableKeyId,
    qrImageUrl,
    qrId,
  };
}

function canAccessOrder(
  event: APIGatewayProxyEventV2,
  order: { userId?: string; sessionId?: string }
): boolean {
  const auth = getAuth(event);
  const sessionId = getSessionId(event);
  return Boolean(
    auth?.isAdmin ||
      (auth?.userId && order.userId === auth.userId) ||
      (sessionId && order.sessionId === sessionId)
  );
}

export async function verifyRazorpayPayment(event: APIGatewayProxyEventV2) {
  const userKey = getUserOrSessionKey(event);
  if (!userKey) return unauthorized("Session or auth required");

  const body = JSON.parse(event.body ?? "{}");
  const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = body as {
    orderId?: string;
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    razorpaySignature?: string;
  };

  if (!orderId || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return badRequest("Missing payment verification fields");
  }

  if (razorpayOrderId.includes("_dev_") || razorpayOrderId.includes("_loadtest_")) {
    return badRequest("Razorpay payment could not be verified");
  }

  const order = await getOrderById(orderId);
  if (!order) return badRequest("Order not found");
  if (!canAccessOrder(event, order)) return forbidden();
  if (order.paymentProvider && order.paymentProvider !== "razorpay") {
    return badRequest("This order is not a Razorpay payment");
  }
  if (order.razorpayOrderId && order.razorpayOrderId !== razorpayOrderId) {
    return badRequest("Payment order mismatch");
  }

  if (
    order.status === ORDER_STATUS.PAID ||
    order.status === ORDER_STATUS.PROCESSING ||
    order.status === ORDER_STATUS.ACCEPTED
  ) {
    return ok({ verified: true, alreadyPaid: true });
  }
  if (order.status !== ORDER_STATUS.PENDING_PAYMENT) {
    return badRequest("This order is not awaiting payment");
  }

  const { keySecret } = getRazorpayCredentials();
  if (!keySecret) {
    return badRequest("Razorpay is not configured");
  }

  const expected = razorpayPaymentSignature(keySecret, razorpayOrderId, razorpayPaymentId);
  if (!razorpaySignaturesMatch(expected, razorpaySignature)) {
    return badRequest("Invalid payment signature");
  }

  const settled = await razorpayCapturedPayment({ order, razorpayPaymentId });
  if (settled === "pending") {
    return ok({ verified: false, status: "pending" });
  }
  if (settled !== "captured") {
    return badRequest(
      settled === "mismatch"
        ? "Payment does not match this order"
        : "Razorpay has not captured this payment"
    );
  }

  await markOrderPaid(orderId, { razorpayPaymentId });
  return ok({ verified: true, status: "paid" });
}

type RazorpaySettleState = "captured" | "pending" | "failed" | "mismatch";

export type RazorpayPaymentMatch =
  | { ok: true }
  | {
      ok: false;
      reason:
        | "missing_payment"
        | "missing_amount"
        | "amount_mismatch"
        | "missing_currency"
        | "currency_mismatch"
        | "missing_order_id"
        | "order_id_mismatch";
    };

/**
 * Captured minor-unit amount, currency, and Razorpay order id must all match the stored order.
 * Missing fields fail closed. Amount is Math.round(order.total * 100) paise or cents.
 */
export function razorpayCapturedPaymentMatchesOrder(
  order: { total: number; currency: string; razorpayOrderId?: string | null },
  payment: { amount?: unknown; currency?: unknown; order_id?: unknown } | null | undefined
): RazorpayPaymentMatch {
  if (!payment) return { ok: false, reason: "missing_payment" };
  if (typeof payment.amount !== "number" || !Number.isFinite(payment.amount)) {
    return { ok: false, reason: "missing_amount" };
  }
  if (payment.amount !== Math.round(order.total * 100)) {
    return { ok: false, reason: "amount_mismatch" };
  }
  if (typeof payment.currency !== "string" || !payment.currency.trim()) {
    return { ok: false, reason: "missing_currency" };
  }
  if (payment.currency.trim().toUpperCase() !== order.currency.trim().toUpperCase()) {
    return { ok: false, reason: "currency_mismatch" };
  }
  if (!order.razorpayOrderId || typeof payment.order_id !== "string" || !payment.order_id.trim()) {
    return { ok: false, reason: "missing_order_id" };
  }
  if (payment.order_id !== order.razorpayOrderId) {
    return { ok: false, reason: "order_id_mismatch" };
  }
  return { ok: true };
}

/** Signature already matched. Confirm Razorpay captured this exact amount before the order is paid. */
async function razorpayCapturedPayment(input: {
  order: { total: number; currency: string; razorpayOrderId?: string | null };
  razorpayPaymentId: string;
}): Promise<RazorpaySettleState> {
  const razorpay = getRazorpay();
  if (!razorpay) return "failed";
  try {
    const payment = (await razorpay.payments.fetch(input.razorpayPaymentId)) as {
      id?: string;
      order_id?: string;
      amount?: number;
      currency?: string;
      status?: string;
    };
    const match = razorpayCapturedPaymentMatchesOrder(input.order, payment);
    if (!match.ok) return "mismatch";
    if (payment.status === "captured") return "captured";
    if (payment.status === "authorized" || payment.status === "created") return "pending";
    return "failed";
  } catch (err) {
    console.error("Razorpay payment fetch failed", err instanceof Error ? err.message : "unknown");
    return "failed";
  }
}

type Notes = Record<string, unknown> | unknown[] | null | undefined;

function notesOrderId(notes: Notes): string | undefined {
  if (!notes || Array.isArray(notes)) return undefined;
  const id = notes.orderId ?? notes.order_id;
  return typeof id === "string" && id.trim() ? id.trim() : undefined;
}

async function findPendingOrderByRazorpayOrderId(
  razorpayOrderId: string
): Promise<{ orderId: string } | null> {
  let startKey: Record<string, unknown> | undefined;
  do {
    const page = await docClient.send(
      new QueryCommand({
        TableName: ORDERS_TABLE,
        IndexName: "GSI3",
        KeyConditionExpression: "GSI3PK = :pk",
        ExpressionAttributeValues: {
          ":pk": orderKeys.gsi3pk(ORDER_STATUS.PENDING_PAYMENT),
        },
        ExclusiveStartKey: startKey,
        Limit: 100,
      })
    );
    const hit = (page.Items ?? []).find(
      (item) => String(item.razorpayOrderId ?? "") === razorpayOrderId
    );
    if (hit?.orderId) return { orderId: String(hit.orderId) };
    startKey = page.LastEvaluatedKey as Record<string, unknown> | undefined;
  } while (startKey);
  return null;
}

/**
 * Resolve our Dynamo order id from a Razorpay payment/order payload.
 * Payment notes often omit orderId — fall back to Razorpay order receipt/notes.
 */
async function resolveOurOrderId(input: {
  notesOrderId?: string;
  razorpayOrderId?: string;
  receipt?: string;
}): Promise<string | undefined> {
  if (input.notesOrderId) {
    const order = await getOrderById(input.notesOrderId);
    if (order) return order.orderId;
  }
  if (input.receipt) {
    const order = await getOrderById(input.receipt);
    if (order) return order.orderId;
  }
  if (input.razorpayOrderId) {
    const razorpay = getRazorpay();
    if (razorpay) {
      try {
        const rpOrder = (await razorpay.orders.fetch(input.razorpayOrderId)) as {
          receipt?: string;
          notes?: Notes;
        };
        const fromNotes = notesOrderId(rpOrder.notes);
        if (fromNotes) {
          const order = await getOrderById(fromNotes);
          if (order) return order.orderId;
        }
        if (rpOrder.receipt) {
          const order = await getOrderById(rpOrder.receipt);
          if (order) return order.orderId;
        }
      } catch (err) {
        console.error("Razorpay orders.fetch failed", {
          razorpayOrderId: input.razorpayOrderId,
          err,
        });
      }
    }
    const pending = await findPendingOrderByRazorpayOrderId(input.razorpayOrderId);
    if (pending) return pending.orderId;
  }
  return undefined;
}

async function markPaidFromRazorpay(input: {
  ourOrderId?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  notesOrderId?: string;
  receipt?: string;
  amount?: unknown;
  currency?: unknown;
  paymentOrderId?: unknown;
  orderEntityId?: unknown;
}): Promise<{ ok: boolean; orderId?: string; reason?: string }> {
  if (
    typeof input.paymentOrderId === "string" &&
    typeof input.orderEntityId === "string" &&
    input.paymentOrderId !== input.orderEntityId
  ) {
    return { ok: false, reason: "order_id_mismatch" };
  }

  const orderId = await resolveOurOrderId({
    notesOrderId: input.notesOrderId ?? input.ourOrderId,
    razorpayOrderId: input.razorpayOrderId,
    receipt: input.receipt,
  });
  if (!orderId) {
    return { ok: false, reason: "order_not_found" };
  }
  const order = await getOrderById(orderId);
  if (!order) return { ok: false, reason: "order_not_found" };

  const match = razorpayCapturedPaymentMatchesOrder(order, {
    amount: input.amount,
    currency: input.currency,
    order_id: typeof input.paymentOrderId === "string" ? input.paymentOrderId : undefined,
  });
  if (!match.ok) {
    console.error("Razorpay payment does not match order", { orderId, reason: match.reason });
    return { ok: false, orderId, reason: match.reason };
  }
  if (isOrderPaymentSettled(order.status)) {
    return { ok: true, orderId, reason: "already_paid" };
  }
  if (order.status !== ORDER_STATUS.PENDING_PAYMENT) {
    return { ok: false, orderId, reason: `status_${order.status}` };
  }

  await markOrderPaid(orderId, { razorpayPaymentId: input.razorpayPaymentId });
  return { ok: true, orderId };
}

/** True if Razorpay reports this order's payment as captured/paid. */
export async function syncRazorpayCaptureForOrder(orderId: string): Promise<{
  synced: boolean;
  alreadyPaid?: boolean;
  paymentId?: string;
  reason?: string;
}> {
  const order = await getOrderById(orderId);
  if (!order) return { synced: false, reason: "order_not_found" };
  if (order.status === ORDER_STATUS.PAID || order.status === ORDER_STATUS.PROCESSING) {
    return { synced: false, alreadyPaid: true };
  }
  if (order.status !== ORDER_STATUS.PENDING_PAYMENT) {
    return { synced: false, reason: `status_${order.status}` };
  }
  if (order.paymentProvider && order.paymentProvider !== "razorpay") {
    return { synced: false, reason: "not_razorpay" };
  }
  const razorpayOrderId = order.razorpayOrderId;
  if (!razorpayOrderId || razorpayOrderId.includes("_dev_") || razorpayOrderId.includes("_loadtest_")) {
    return { synced: false, reason: "no_razorpay_order" };
  }

  const razorpay = getRazorpay();
  if (!razorpay) return { synced: false, reason: "razorpay_not_configured" };

  try {
    const payments = (await razorpay.orders.fetchPayments(razorpayOrderId)) as {
      items?: Array<{
        id?: string;
        status?: string;
        amount?: unknown;
        currency?: unknown;
        order_id?: unknown;
      }>;
    };
    const items = payments.items ?? [];
    const captured = items.find(
      (payment) =>
        payment.status === "captured" &&
        typeof payment.id === "string" &&
        payment.id.length > 0 &&
        razorpayCapturedPaymentMatchesOrder(order, payment).ok
    );
    if (!captured?.id) {
      const rejected = items.some((payment) => payment.status === "captured");
      return { synced: false, reason: rejected ? "payment_mismatch" : "not_captured_at_razorpay" };
    }
    await markOrderPaid(orderId, { razorpayPaymentId: captured.id });
    console.log("Razorpay reconcile marked paid", { orderId, paymentId: captured.id, razorpayOrderId });
    return { synced: true, paymentId: captured.id };
  } catch (err) {
    console.error("Razorpay sync failed", { orderId, razorpayOrderId, err });
    return {
      synced: false,
      reason: err instanceof Error ? err.message : "sync_failed",
    };
  }
}

/**
 * Cron safety net: pending Razorpay orders where money was captured but
 * client verify / webhook did not update DynamoDB (e.g. tab crash).
 */
export async function reconcilePendingRazorpayPayments(): Promise<{
  checked: number;
  synced: number;
  errors: number;
}> {
  const razorpay = getRazorpay();
  if (!razorpay) return { checked: 0, synced: 0, errors: 0 };

  let checked = 0;
  let synced = 0;
  let errors = 0;
  let startKey: Record<string, unknown> | undefined;
  const minAgeMs = 2 * 60 * 1000; // give client verify a chance first
  const cutoff = Date.now() - minAgeMs;

  do {
    const page = await docClient.send(
      new QueryCommand({
        TableName: ORDERS_TABLE,
        IndexName: "GSI3",
        KeyConditionExpression: "GSI3PK = :pk",
        ExpressionAttributeValues: {
          ":pk": orderKeys.gsi3pk(ORDER_STATUS.PENDING_PAYMENT),
        },
        ExclusiveStartKey: startKey,
        Limit: 50,
      })
    );

    for (const item of page.Items ?? []) {
      if (String(item.paymentProvider ?? "razorpay") !== "razorpay") continue;
      if (!item.razorpayOrderId) continue;
      const created = Date.parse(String(item.createdAt ?? ""));
      if (Number.isFinite(created) && created > cutoff) continue;

      checked += 1;
      const result = await syncRazorpayCaptureForOrder(String(item.orderId));
      if (result.synced) synced += 1;
      else if (
        result.reason &&
        !["not_captured_at_razorpay", "no_razorpay_order", "payment_mismatch"].includes(result.reason)
      ) {
        errors += 1;
      }
    }
    startKey = page.LastEvaluatedKey as Record<string, unknown> | undefined;
  } while (startKey);

  if (synced > 0 || checked > 0) {
    console.log("Razorpay reconcile complete", { checked, synced, errors });
  }
  return { checked, synced, errors };
}

export async function syncAdminOrderPayment(event: APIGatewayProxyEventV2) {
  if (!requireAdmin(event)) return forbidden();
  const orderId = event.pathParameters?.orderId;
  if (!orderId) return badRequest("orderId required");

  const order = await getOrderById(orderId);
  if (!order) return notFound("Order not found");

  const result = await syncRazorpayCaptureForOrder(orderId);
  if (result.alreadyPaid) {
    return ok({ synced: false, alreadyPaid: true, order: await getOrderById(orderId) });
  }
  if (!result.synced) {
    return badRequest(
      result.reason === "not_captured_at_razorpay"
        ? "Razorpay has not captured a payment for this order yet"
        : `Could not sync payment (${result.reason ?? "unknown"})`
    );
  }
  return ok({
    synced: true,
    paymentId: result.paymentId,
    order: await getOrderById(orderId),
  });
}

function razorpayRawBody(event: APIGatewayProxyEventV2): string {
  if (!event.body) return "";
  if (event.isBase64Encoded) return Buffer.from(event.body, "base64").toString("utf8");
  return event.body;
}

function stringField(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value : undefined;
}

/** Validate a signed webhook payment, then mark Paid only when every field matches. */
async function settleWebhookPayment(
  eventName: string,
  payment: Record<string, unknown> | undefined,
  rpOrder?: Record<string, unknown>,
  qr?: Record<string, unknown>
): Promise<{ ok: boolean; orderId?: string; reason?: string }> {
  if (!payment) {
    console.error("Razorpay webhook missing payment", { eventName });
    return { ok: false, reason: "missing_payment" };
  }
  const paymentOrderId = stringField(payment.order_id);
  const orderEntityId = stringField(rpOrder?.id);
  return markPaidFromRazorpay({
    notesOrderId:
      notesOrderId(payment.notes as Notes) ??
      notesOrderId(rpOrder?.notes as Notes) ??
      notesOrderId(qr?.notes as Notes),
    razorpayOrderId: paymentOrderId ?? orderEntityId,
    razorpayPaymentId: stringField(payment.id),
    receipt: stringField(rpOrder?.receipt),
    amount: payment.amount,
    currency: payment.currency,
    paymentOrderId,
    orderEntityId,
  });
}

export async function razorpayWebhook(event: APIGatewayProxyEventV2) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
  const env = process.env.ENVIRONMENT ?? "dev";

  if (!secret) {
    console.error("RAZORPAY_WEBHOOK_SECRET missing — cannot confirm payments after tab crash");
    if (env === "prod" || env === "staging") {
      return serverError("Razorpay webhook secret not configured");
    }
    return ok({ received: true, mode: "dev" });
  }

  const signature =
    event.headers?.["x-razorpay-signature"] ?? event.headers?.["X-Razorpay-Signature"];
  if (!signature) return badRequest("Missing signature");

  const rawBody = razorpayRawBody(event);
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  if (!razorpaySignaturesMatch(expected, signature)) return badRequest("Invalid signature");

  try {
    const payload = JSON.parse(rawBody || "{}") as {
      event?: string;
      payload?: {
        payment?: { entity?: Record<string, unknown> };
        order?: { entity?: Record<string, unknown> };
        qr_code?: { entity?: Record<string, unknown> };
      };
    };

    const eventName = payload.event ?? "";

    if (eventName === "payment.captured" || eventName === "order.paid") {
      const payment = payload.payload?.payment?.entity;
      const rpOrder = payload.payload?.order?.entity;
      const result = await settleWebhookPayment(eventName, payment, rpOrder);
      if (!result.ok) {
        console.error("Razorpay webhook ignored payment", {
          eventName,
          reason: result.reason,
          paymentId: payment?.id,
        });
      }
    }

    if (eventName === "payment.failed") {
      const payment = payload.payload?.payment?.entity;
      const orderId = await resolveOurOrderId({
        notesOrderId: notesOrderId(payment?.notes as Notes),
        razorpayOrderId: payment?.order_id ? String(payment.order_id) : undefined,
      });
      // Do not auto-cancel — customer may retry payment on the same order.
      console.warn("Razorpay payment.failed", {
        orderId,
        paymentId: payment?.id,
        reason: payment?.error_description,
      });
    }

    if (eventName === "qr_code.credited") {
      const qr = payload.payload?.qr_code?.entity;
      const payment = payload.payload?.payment?.entity;
      const result = await settleWebhookPayment("qr_code.credited", payment, undefined, qr);
      if (!result.ok) {
        console.error("Razorpay webhook ignored payment", {
          eventName,
          reason: result.reason,
          paymentId: payment?.id,
        });
      }
    }

    return ok({ received: true });
  } catch (err) {
    console.error("Razorpay webhook error", err);
    return serverError(String(err));
  }
}
