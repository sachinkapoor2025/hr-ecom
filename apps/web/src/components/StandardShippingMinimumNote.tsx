"use client";

import { USARAKHI_MIN_ORDER_USD, USARAKHI_STANDARD_DELIVERY_DETAIL } from "@hr-ecom/shared";
import type { DisplayCurrency } from "@/lib/currency-context";

type Props = {
  /** Amount still needed for free standard shipping (0 = already free). */
  topUpAmount: number;
  formatMoney: (amount: number, currency: DisplayCurrency) => string;
  currency: DisplayCurrency;
  className?: string;
  compact?: boolean;
  /** Cart mixes UsaRakhi + Orange County (or other vendors). */
  multiVendor?: boolean;
  /** Cart is Orange County only — always free shipping. */
  orangeCountyOnly?: boolean;
};

/**
 * Standard shipping: UsaRakhi $15 minimum; Orange County always free.
 */
export function StandardShippingMinimumNote({
  topUpAmount,
  formatMoney,
  currency,
  className = "",
  compact = false,
  multiVendor = false,
  orangeCountyOnly = false,
}: Props) {
  return (
    <div
      className={`rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm leading-snug ${className}`}
    >
      {multiVendor ? (
        <p
          className={`mb-2 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-2 font-semibold text-amber-950 ${
            compact ? "text-xs sm:text-sm" : "text-sm"
          }`}
        >
          You selected products from different vendors — shipping is calculated separately.
          UsaRakhi needs a ${USARAKHI_MIN_ORDER_USD} minimum (remaining amount is added as
          shipping). Flowers, paid hampers, and cakes keep the charge shown on the product.
        </p>
      ) : null}
      <p className={`font-semibold text-primary ${compact ? "text-xs sm:text-sm" : ""}`}>
        {orangeCountyOnly && topUpAmount > 0
          ? `Shipping ${formatMoney(topUpAmount, currency)}`
          : orangeCountyOnly
            ? "Standard USA delivery · 5 business days."
            : USARAKHI_STANDARD_DELIVERY_DETAIL}
      </p>
      {topUpAmount > 0 ? (
        <p className={`mt-1.5 font-semibold text-emerald-800 ${compact ? "text-xs sm:text-sm" : ""}`}>
          {multiVendor
            ? `Shipping of ${formatMoney(topUpAmount, currency)} will be added unless you add more UsaRakhi products to reach $${USARAKHI_MIN_ORDER_USD}.`
            : orangeCountyOnly
              ? `Shipping of ${formatMoney(topUpAmount, currency)} is added for this Orange County product.`
              : `Add ${formatMoney(topUpAmount, currency)} more in products to get free standard shipping.`}
        </p>
      ) : (
        <p className={`mt-1.5 font-semibold text-emerald-700 ${compact ? "text-xs sm:text-sm" : ""}`}>
          {multiVendor
            ? "UsaRakhi qualifies for free shipping. Other products use the shipping shown on each product."
            : orangeCountyOnly
              ? "Shipping is free on this order."
              : "Your order qualifies for free standard shipping."}
        </p>
      )}
    </div>
  );
}
