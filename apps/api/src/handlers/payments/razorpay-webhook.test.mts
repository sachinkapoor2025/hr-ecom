import assert from "node:assert/strict";
import crypto from "node:crypto";
import http from "node:http";
import https from "node:https";
import { mock, beforeEach, describe, it } from "node:test";
import type { APIGatewayProxyEventV2 } from "aws-lambda";

function blockPaymentHosts(mod: typeof https) {
  const original = mod.request;
  mod.request = function request(this: unknown, options: unknown, ...rest: unknown[]) {
    const host =
      typeof options === "string"
        ? options
        : (options as { hostname?: string; host?: string })?.hostname ||
          (options as { host?: string })?.host ||
          "";
    if (String(host).includes("razorpay.com") || String(host).includes("stripe.com")) {
      throw new Error(`Blocked payment host ${host}`);
    }
    return original.call(this, options as never, ...(rest as never[]));
  } as typeof https.request;
}

blockPaymentHosts(https);
blockPaymentHosts(http);

process.env.USE_MEMORY_DB = "true";
process.env.LOAD_TEST_MODE = "false";
process.env.ENVIRONMENT = "prod";
process.env.RAZORPAY_WEBHOOK_SECRET = "whsec_test_only";
process.env.RAZORPAY_KEY_ID = "rzp_test_only";
process.env.RAZORPAY_KEY_SECRET = "rzp_test_secret_only";
delete process.env.RAZOR_KEY_ID;
delete process.env.RAZOR_KEY_SECRET;
delete process.env.STRIPE_SECRET_KEY;
delete process.env.STRIPE_WEBHOOK_SECRET;

const ORDER_ID = "11111111-1111-4111-8111-111111111111";
const RAZORPAY_ORDER_ID = "order_test_inr";

type Stored = {
  orderId: string;
  status: string;
  total: number;
  currency: string;
  razorpayOrderId?: string;
  paymentProvider?: string;
};

const orders = new Map<string, Stored>();
const paidCalls: string[] = [];
const paymentLists = new Map<string, { items: Array<Record<string, unknown>> }>();
let orderFetchCalls = 0;

mock.module("../orders", {
  exports: {
    async getOrderById(orderId: string) {
      const order = orders.get(orderId);
      return order ? { ...order } : null;
    },
    async markOrderPaid(orderId: string) {
      const order = orders.get(orderId);
      if (!order || order.status !== "pending_payment") return;
      order.status = "paid";
      paidCalls.push(orderId);
    },
  },
});

mock.module("razorpay", {
  exports: {
    default: class Razorpay {
      orders = {
        fetchPayments: async (id: string) => paymentLists.get(id) ?? { items: [] },
        fetch: async () => {
          orderFetchCalls += 1;
          throw new Error("Refusing to treat Razorpay order status as payment");
        },
        create: async () => {
          throw new Error("Refusing to create a Razorpay order");
        },
      };
      payments = {
        fetch: async () => {
          throw new Error("Refusing a live Razorpay payment fetch");
        },
      };
      qrCode = {
        create: async () => {
          throw new Error("Refusing a live Razorpay QR create");
        },
      };
    },
  },
});

const { razorpayWebhook, syncRazorpayCaptureForOrder, razorpayCapturedPaymentMatchesOrder } = await import(
  "./razorpay.ts"
);

function putOrder(partial: Partial<Stored> = {}) {
  const order: Stored = {
    orderId: ORDER_ID,
    status: "pending_payment",
    total: 3800,
    currency: "INR",
    razorpayOrderId: RAZORPAY_ORDER_ID,
    paymentProvider: "razorpay",
    ...partial,
  };
  orders.set(order.orderId, order);
  return order;
}

function payment(partial: Record<string, unknown> = {}) {
  return {
    id: "pay_test_captured",
    amount: 380000,
    currency: "INR",
    status: "captured",
    order_id: RAZORPAY_ORDER_ID,
    notes: { orderId: ORDER_ID },
    ...partial,
  };
}

function signedEvent(payload: unknown): APIGatewayProxyEventV2 {
  const body = JSON.stringify(payload);
  const signature = crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET ?? "")
    .update(body)
    .digest("hex");
  return {
    version: "2.0",
    routeKey: "POST /webhooks/razorpay",
    rawPath: "/webhooks/razorpay",
    rawQueryString: "",
    headers: { "x-razorpay-signature": signature },
    requestContext: {} as APIGatewayProxyEventV2["requestContext"],
    isBase64Encoded: false,
    body,
  };
}

async function post(
  eventName: string,
  entity: Record<string, unknown> | undefined,
  extra: Record<string, unknown> = {}
) {
  const result = await razorpayWebhook(
    signedEvent({
      event: eventName,
      payload: {
        ...(entity ? { payment: { entity } } : {}),
        ...extra,
      },
    })
  );
  return result as { statusCode?: number; body?: string };
}

beforeEach(() => {
  orders.clear();
  paidCalls.length = 0;
  paymentLists.clear();
  orderFetchCalls = 0;
});

describe("razorpayCapturedPaymentMatchesOrder", () => {
  const order = { total: 3800, currency: "INR", razorpayOrderId: RAZORPAY_ORDER_ID };

  it("accepts the captured amount, currency, and Razorpay order id", () => {
    assert.deepEqual(razorpayCapturedPaymentMatchesOrder(order, payment()), { ok: true });
  });

  it("rejects an amount that is one paisa off", () => {
    const small = { total: 38, currency: "INR", razorpayOrderId: RAZORPAY_ORDER_ID };
    assert.equal(Math.round(small.total * 100), 3800);
    assert.deepEqual(razorpayCapturedPaymentMatchesOrder(small, payment({ amount: 3801 })), {
      ok: false,
      reason: "amount_mismatch",
    });
  });

  it("rejects the wrong currency", () => {
    assert.deepEqual(razorpayCapturedPaymentMatchesOrder(order, payment({ currency: "USD" })), {
      ok: false,
      reason: "currency_mismatch",
    });
  });

  it("rejects a different Razorpay order id", () => {
    assert.deepEqual(razorpayCapturedPaymentMatchesOrder(order, payment({ order_id: "order_other" })), {
      ok: false,
      reason: "order_id_mismatch",
    });
  });

  it("rejects a missing payment, amount, currency, or order id", () => {
    assert.equal(razorpayCapturedPaymentMatchesOrder(order, null).ok, false);
    const missingAmount = razorpayCapturedPaymentMatchesOrder(order, payment({ amount: undefined }));
    const missingCurrency = razorpayCapturedPaymentMatchesOrder(order, payment({ currency: undefined }));
    const missingOrder = razorpayCapturedPaymentMatchesOrder(order, payment({ order_id: undefined }));
    assert.equal(missingAmount.ok, false);
    assert.equal(missingCurrency.ok, false);
    assert.equal(missingOrder.ok, false);
    if (!missingAmount.ok) assert.equal(missingAmount.reason, "missing_amount");
    if (!missingCurrency.ok) assert.equal(missingCurrency.reason, "missing_currency");
    if (!missingOrder.ok) assert.equal(missingOrder.reason, "missing_order_id");
  });

  it("rejects amount 1 for an order of ₹3,800", () => {
    assert.equal(Math.round(order.total * 100), 380000);
    assert.deepEqual(razorpayCapturedPaymentMatchesOrder(order, payment({ amount: 1 })), {
      ok: false,
      reason: "amount_mismatch",
    });
  });
});

describe("razorpay webhook settlement", () => {
  it("marks Paid exactly once for a valid captured payment", async () => {
    putOrder();
    const first = await post("payment.captured", payment());
    const second = await post("payment.captured", payment());
    assert.equal(first.statusCode, 200);
    assert.equal(second.statusCode, 200);
    assert.deepEqual(paidCalls, [ORDER_ID]);
    assert.equal(orders.get(ORDER_ID)?.status, "paid");
  });

  it("does not mark Paid when payment.captured amount is 1 for ₹3,800", async () => {
    putOrder();
    const result = await post("payment.captured", payment({ amount: 1 }));
    assert.equal(result.statusCode, 200);
    assert.deepEqual(paidCalls, []);
    assert.equal(orders.get(ORDER_ID)?.status, "pending_payment");
  });

  it("does not mark Paid when order.paid has a mismatched amount", async () => {
    putOrder();
    const result = await post("order.paid", payment({ amount: 379999 }), {
      order: { entity: { id: RAZORPAY_ORDER_ID, receipt: ORDER_ID, notes: { orderId: ORDER_ID } } },
    });
    assert.equal(result.statusCode, 200);
    assert.deepEqual(paidCalls, []);
    assert.equal(orders.get(ORDER_ID)?.status, "pending_payment");
  });

  it("does not mark Paid when qr_code.credited has a mismatched amount", async () => {
    putOrder();
    const result = await post("qr_code.credited", payment({ amount: 1 }), {
      qr_code: { entity: { notes: { orderId: ORDER_ID } } },
    });
    assert.equal(result.statusCode, 200);
    assert.deepEqual(paidCalls, []);
    assert.equal(orders.get(ORDER_ID)?.status, "pending_payment");
  });

  it("does not mark Paid for the wrong currency or Razorpay order id", async () => {
    putOrder();
    await post("payment.captured", payment({ currency: "USD" }));
    await post("payment.captured", payment({ order_id: "order_other" }));
    assert.deepEqual(paidCalls, []);
    assert.equal(orders.get(ORDER_ID)?.status, "pending_payment");
  });

  it("does not mark Paid when payment fields are missing", async () => {
    putOrder();
    await post("payment.captured", undefined, {
      order: { entity: { id: RAZORPAY_ORDER_ID, notes: { orderId: ORDER_ID } } },
    });
    await post("payment.captured", payment({ amount: undefined }));
    await post("payment.captured", payment({ currency: "" }));
    await post("payment.captured", payment({ order_id: "" }));
    assert.deepEqual(paidCalls, []);
    assert.equal(orders.get(ORDER_ID)?.status, "pending_payment");
  });

  it("leaves a failed payment unpaid", async () => {
    putOrder();
    const result = await post("payment.failed", payment({ status: "failed", error_description: "Card declined" }));
    assert.equal(result.statusCode, 200);
    assert.deepEqual(paidCalls, []);
    assert.equal(orders.get(ORDER_ID)?.status, "pending_payment");
  });
});

describe("syncRazorpayCaptureForOrder", () => {
  it("marks Paid once when the captured payment matches amount, currency, and order id", async () => {
    putOrder();
    paymentLists.set(RAZORPAY_ORDER_ID, { items: [payment()] });
    const first = await syncRazorpayCaptureForOrder(ORDER_ID);
    const second = await syncRazorpayCaptureForOrder(ORDER_ID);
    assert.equal(first.synced, true);
    assert.equal(first.paymentId, "pay_test_captured");
    assert.equal(second.alreadyPaid, true);
    assert.deepEqual(paidCalls, [ORDER_ID]);
    assert.equal(orderFetchCalls, 0);
  });

  it("does not mark Paid for a one-paisa mismatch, wrong currency, or wrong order id", async () => {
    putOrder({ total: 38 });
    paymentLists.set(RAZORPAY_ORDER_ID, { items: [payment({ amount: 3801 })] });
    const amount = await syncRazorpayCaptureForOrder(ORDER_ID);
    assert.equal(amount.synced, false);
    assert.equal(amount.reason, "payment_mismatch");

    orders.get(ORDER_ID)!.total = 3800;
    paymentLists.set(RAZORPAY_ORDER_ID, { items: [payment({ currency: "USD" })] });
    const currency = await syncRazorpayCaptureForOrder(ORDER_ID);
    assert.equal(currency.reason, "payment_mismatch");

    paymentLists.set(RAZORPAY_ORDER_ID, { items: [payment({ order_id: "order_other" })] });
    const orderId = await syncRazorpayCaptureForOrder(ORDER_ID);
    assert.equal(orderId.reason, "payment_mismatch");
    assert.deepEqual(paidCalls, []);
    assert.equal(orders.get(ORDER_ID)?.status, "pending_payment");
  });

  it("does not mark Paid when Razorpay only says the order status is paid", async () => {
    putOrder();
    paymentLists.set(RAZORPAY_ORDER_ID, { items: [] });
    const result = await syncRazorpayCaptureForOrder(ORDER_ID);
    assert.equal(result.synced, false);
    assert.equal(result.reason, "not_captured_at_razorpay");
    assert.equal(orderFetchCalls, 0);
    assert.deepEqual(paidCalls, []);
    assert.equal(orders.get(ORDER_ID)?.status, "pending_payment");
  });
});
