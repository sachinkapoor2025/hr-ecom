import { isOrderPaymentSettled, type Order } from "@hr-ecom/shared";
import { api } from "./api";

export type StripeConfirmStatus = "paid" | "pending" | "failed" | "cancelled";

/**
 * Ask the API to verify the PaymentIntent. The live API may not have
 * /payments/stripe/confirm yet; the Stripe webhook still marks the order paid.
 * This never treats a missing route or a client-only success as paid.
 */
export async function confirmStripeWithServer(input: {
  orderId: string;
  paymentIntentId: string;
  sessionId?: string;
  token?: string | null;
}): Promise<StripeConfirmStatus> {
  try {
    const confirmed = await api<{ status?: string }>("/payments/stripe/confirm", {
      method: "POST",
      sessionId: input.sessionId,
      token: input.token ?? undefined,
      body: JSON.stringify({
        orderId: input.orderId,
        paymentIntentId: input.paymentIntentId,
      }),
    });
    if (confirmed.status === "paid") return "paid";
    if (confirmed.status === "failed" || confirmed.status === "cancelled") return confirmed.status;
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    const routeMissing = /route not found/i.test(message);
    if (!routeMissing && !/could not be confirmed/i.test(message)) {
      // A definite rejection (forbidden, mismatch) should not be hidden.
      if (/does not match|not a stripe|not configured|forbidden|unauthorized/i.test(message)) {
        throw err;
      }
    }
  }

  for (let attempt = 0; attempt < 8; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    try {
      const data = await api<{ order: Order }>(`/orders/${input.orderId}`, {
        sessionId: input.sessionId,
        token: input.token ?? undefined,
      });
      if (isOrderPaymentSettled(data.order.status)) return "paid";
    } catch {
      /* the order page can still be retried */
    }
  }
  return "pending";
}
