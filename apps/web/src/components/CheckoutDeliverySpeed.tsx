"use client";

import {
  deliveryDateShippingLabel,
  deliveryDateShippingUsd,
  type DeliveryDateTier,
} from "@hr-ecom/shared";

const SPEEDS: DeliveryDateTier[] = ["next_day", "within_3_days", "within_5_days"];

export function CheckoutDeliverySpeed({
  tier,
  quantity,
  formatUsd,
  onChange,
}: {
  tier: DeliveryDateTier;
  quantity: number;
  formatUsd: (usd: number) => string;
  onChange: (tier: DeliveryDateTier) => void;
}) {
  const qty = Math.max(0, quantity);

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold text-slate-900">Delivery speed</legend>
      <div className="space-y-2">
        {SPEEDS.map((speed) => {
          const selected = tier === speed;
          const usd = deliveryDateShippingUsd(speed) * qty;
          return (
            <button
              key={speed}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(speed)}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left ${
                selected ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-white"
              }`}
            >
              <span className="text-sm font-semibold text-nav">{deliveryDateShippingLabel(speed)}</span>
              <span className="text-sm font-semibold text-slate-800">{usd === 0 ? "Free" : formatUsd(usd)}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
