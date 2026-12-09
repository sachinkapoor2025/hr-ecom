"use client";

import { useEffect, useState } from "react";
import {
  deliveryDateShippingLabel,
  deliveryDateShippingUsd,
  earliestDeliveryYmd,
  type DeliveryDateTier,
} from "@hr-ecom/shared";
import { useCurrency } from "@/lib/currency-context";
import type { CartDeliveryChoice } from "@/lib/cart-context";

const SPEEDS: DeliveryDateTier[] = ["next_day", "within_3_days", "within_5_days"];

export function DeliverySpeedDialog({
  open,
  busy,
  onClose,
  onConfirm,
}: {
  open: boolean;
  busy: boolean;
  onClose: () => void;
  onConfirm: (delivery: CartDeliveryChoice) => void;
}) {
  const { format } = useCurrency();
  const [tier, setTier] = useState<DeliveryDateTier>("within_5_days");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const priceLabel = (speed: DeliveryDateTier) => {
    const usd = deliveryDateShippingUsd(speed);
    return usd === 0 ? "Free" : format(usd, "USD");
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-3 sm:p-6"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <button
        type="button"
        aria-label="Close delivery options"
        className="absolute inset-0 bg-slate-900/50"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delivery-speed-title"
        className="relative w-full max-w-md rounded-2xl bg-white shadow-xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <h2 id="delivery-speed-title" className="text-base font-semibold text-nav">
            Select delivery speed
          </h2>
          <button type="button" onClick={onClose} className="text-sm text-slate-500 hover:text-slate-800">
            Close
          </button>
        </div>
        <div className="space-y-2 px-4 py-4">
          {SPEEDS.map((speed) => {
            const selected = tier === speed;
            return (
              <button
                key={speed}
                type="button"
                aria-pressed={selected}
                onClick={() => setTier(speed)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left ${
                  selected ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-white"
                }`}
              >
                <span className="text-sm font-semibold text-nav">{deliveryDateShippingLabel(speed)}</span>
                <span className="text-sm font-semibold text-slate-800">{priceLabel(speed)}</span>
              </button>
            );
          })}
        </div>
        <div className="flex justify-end border-t border-slate-100 px-4 py-4">
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              onConfirm({
                deliveryMethod: tier,
                preferredDeliveryDate: earliestDeliveryYmd(tier),
              })
            }
            className="rounded-md bg-nav px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-primary disabled:opacity-50"
          >
            {busy ? "Adding..." : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
