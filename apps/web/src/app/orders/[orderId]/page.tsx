"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { useSessionId } from "@/lib/session";
import { useAuth } from "@/lib/auth-context";
import { trackPurchase } from "@/lib/track";
import { OrderConfirmation } from "@/components/OrderConfirmation";
import { SiteLogoLink } from "@/components/SiteLogo";
import { isOrderPaymentSettled, type Order } from "@hr-ecom/shared";

function OrderDetailInner({ orderId }: { orderId: string }) {
  const searchParams = useSearchParams();
  const sessionId = useSessionId();
  const { token } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const purchaseTracked = useRef(false);

  const isDev = searchParams.get("dev") === "1";
  const redirectStatus = searchParams.get("redirect_status");
  const paymentIntentId = searchParams.get("payment_intent");

  useEffect(() => {
    if (!sessionId) return;

    const load = async () => {
      setLoading(true);
      setError("");
      setNotice("");
      try {
        if (
          paymentIntentId &&
          (redirectStatus === "succeeded" || redirectStatus === "processing" || redirectStatus === "pending")
        ) {
          try {
            const confirmed = await api<{ status: string }>(`/payments/stripe/confirm`, {
              method: "POST",
              sessionId,
              token,
              body: JSON.stringify({ orderId, paymentIntentId }),
            });
            if (confirmed.status === "pending") {
              setNotice(
                "Your Stripe payment is still processing. This page will show the order as paid once it completes."
              );
            } else if (confirmed.status === "failed" || confirmed.status === "cancelled") {
              setNotice("Stripe did not complete this payment. You can retry from checkout.");
            }
          } catch (err) {
            setNotice(
              err instanceof Error
                ? err.message
                : "Stripe payment could not be confirmed yet. If you were charged, the order will update shortly."
            );
          }
        } else if (redirectStatus === "failed" || redirectStatus === "requires_payment_method") {
          setNotice("Your payment was not completed. You can retry payment below.");
        } else if (redirectStatus === "canceled" || redirectStatus === "cancelled") {
          setNotice("Payment was cancelled. You can retry payment below.");
        }

        const data = await api<{ order: Order }>(`/orders/${orderId}`, { sessionId, token });
        setOrder(data.order);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load order");
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [orderId, sessionId, token, paymentIntentId, redirectStatus]);

  useEffect(() => {
    if (!order || purchaseTracked.current) return;
    // Any post-payment status (paid → shipped → delivered…) counts as a purchase.
    const settled = isOrderPaymentSettled(order.status) || isDev;
    if (!settled) return;
    purchaseTracked.current = true;
    trackPurchase(order.total, {
      orderId: order.orderId,
      provider: order.paymentProvider ?? "unknown",
      currency: order.currency,
    }, order.items?.map((item) => ({
      item_id: item.productSlug,
      item_name: item.name,
      price: item.price,
      quantity: item.quantity,
    })));
  }, [order, isDev]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 px-4">
        <SiteLogoLink />
        <p className="text-slate-600 animate-pulse">Loading your order…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center px-4 text-center">
        <SiteLogoLink className="mb-6" />
        <h1 className="text-2xl font-bold text-primary mb-3">Order not found</h1>
        <p className="text-slate-600 mb-6 max-w-sm">{error || "We couldn't find this order."}</p>
        <Link
          href="/products"
          className="inline-flex rounded-lg bg-primary text-white font-bold px-6 py-3 hover:bg-primary/90 transition"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  // Must include shipped/processing/delivered — not only the literal "paid" status.
  const paid = isOrderPaymentSettled(order.status) || isDev;

  return <OrderConfirmation order={order} paid={paid} notice={paid ? undefined : notice || undefined} />;
}

export default function OrderPage({ params }: { params: Promise<{ orderId: string }> }) {
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    void params.then((p) => setOrderId(p.orderId));
  }, [params]);

  if (!orderId) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-slate-600">Loading…</div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-[50vh] flex items-center justify-center text-slate-600">Loading…</div>
      }
    >
      <OrderDetailInner orderId={orderId} />
    </Suspense>
  );
}
