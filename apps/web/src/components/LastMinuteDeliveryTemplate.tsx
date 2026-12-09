"use client";

import {
  checkoutShippingOptionsForCart,
  expeditedOptionPriceInCurrency,
  USARAKHI_MIN_ORDER_USD,
  type CheckoutShippingOptionId,
  type ExpeditedShippingDef,
} from "@hr-ecom/shared";
import type { DisplayCurrency } from "@/lib/currency-context";
import { StandardShippingMinimumNote } from "@/components/StandardShippingMinimumNote";

type FormatMoney = (amount: number, currency: DisplayCurrency) => string;

export type LastMinuteDeliveryTemplateProps = {
  value: CheckoutShippingOptionId;
  onChange: (option: CheckoutShippingOptionId) => void;
  /** Standard (threshold) shipping charge currently due. */
  standardCharge: number;
  formatMoney: FormatMoney;
  currency: DisplayCurrency;
  usdInrRate: number;
  className?: string;
  options?: readonly ExpeditedShippingDef[];
  /** Radio group name — keep unique if two templates ever share a page. */
  name?: string;
  /** Visible heading. Checkout uses the numbered step. */
  heading?: string;
  /** Cart mixes UsaRakhi + Orange County — shipping rules apply per vendor. */
  multiVendor?: boolean;
  /** Cart is Orange County only — Rakhi hampers ship free. Flowers, hampers, and cakes use their own rates. */
  orangeCountyOnly?: boolean;
  /** Cake units. Each cake adds the selected method price. */
  cakeQuantity?: number;
};

/**
 * Delivery picker used on cart and checkout. Standard USA delivery only.
 */
export function LastMinuteDeliveryTemplate({
  value,
  onChange,
  standardCharge,
  formatMoney,
  currency,
  usdInrRate,
  className = "",
  options = checkoutShippingOptionsForCart(),
  name = "shippingOption",
  heading = "2. Shipping method",
  multiVendor = false,
  orangeCountyOnly = false,
  cakeQuantity = 0,
}: LastMinuteDeliveryTemplateProps) {
  const standard = options.find((o) => o.id === "standard");
  const cakeChoices = options.filter((option) => option.id.startsWith("cake_"));
  const optionCharge = (option: ExpeditedShippingDef) => {
    if (option.id === "standard" || cakeQuantity <= 0) return standardCharge;
    const unit = expeditedOptionPriceInCurrency(option.id, currency === "INR" ? "INR" : "USD", usdInrRate);
    return standardCharge + unit * cakeQuantity;
  };

  return (
    <section
      className={`rounded-xl border border-primary/15 bg-gradient-to-b from-slate-50 via-white to-white overflow-hidden shadow-sm ${className}`}
      aria-labelledby="last-minute-delivery-heading"
    >
      <header className="px-4 sm:px-5 pt-4 sm:pt-5 pb-3 border-b border-slate-100">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-nav">Delivery</p>
        <h2
          id="last-minute-delivery-heading"
          className="mt-1 text-lg sm:text-xl font-bold text-primary leading-snug"
        >
          {heading}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
          {cakeChoices.length
            ? "Choose next-business-day, second-business-day, or Saturday cake delivery. The charge below includes that cake delivery."
            : orangeCountyOnly && standardCharge <= 0
              ? "Standard USA delivery · 5 business days. Shipping is free on this order."
              : orangeCountyOnly
                ? "Flower and hamper shipping is the amount shown on the product. Free shipping applies only when that amount is zero."
                : "Standard USA delivery · 5 business days. Free shipping applies on UsaRakhi orders of $15 or more."}
        </p>
        {multiVendor ? (
          <p className="mt-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs sm:text-sm font-semibold text-amber-950 leading-snug">
            You selected products from different vendors — shipping is calculated separately.
            UsaRakhi needs a ${USARAKHI_MIN_ORDER_USD} minimum. Flowers, paid hampers, and cakes
            keep their own shipping charge.
          </p>
        ) : null}
      </header>

      <fieldset className="p-3 sm:p-4">
        <legend className="sr-only">Delivery speed</legend>
        {standard ? (
          <label
            className={`flex gap-3 rounded-lg border-2 px-3 py-3 cursor-pointer transition ${
              value === "standard"
                ? "border-nav bg-white ring-1 ring-nav/20 shadow-sm"
                : "border-slate-200 bg-white/80 hover:border-slate-300"
            }`}
          >
            <input
              type="radio"
              name={name}
              value="standard"
              checked={value === "standard"}
              onChange={() => onChange("standard")}
              className="mt-1 h-4 w-4 border-slate-300 text-nav focus:ring-nav"
            />
            <span className="flex-1 min-w-0">
              <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="text-sm font-bold text-slate-900">{standard.label}</span>
                <span
                  className={`text-sm font-bold tabular-nums ${
                    standardCharge <= 0 ? "text-accent" : "text-primary"
                  }`}
                >
                  {standardCharge <= 0 ? "FREE" : formatMoney(standardCharge, currency)}
                </span>
              </span>
              <StandardShippingMinimumNote
                topUpAmount={standardCharge}
                formatMoney={formatMoney}
                currency={currency}
                className="mt-2"
                compact
                multiVendor={multiVendor}
                orangeCountyOnly={orangeCountyOnly}
              />
            </span>
          </label>
        ) : null}

        {cakeChoices.map((option) => {
          const charge = optionCharge(option);
          return (
            <label
              key={option.id}
              className={`mt-2 flex gap-3 rounded-lg border-2 px-3 py-3 cursor-pointer transition ${
                value === option.id
                  ? "border-nav bg-white ring-1 ring-nav/20 shadow-sm"
                  : "border-slate-200 bg-white/80 hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option.id}
                checked={value === option.id}
                onChange={() => onChange(option.id)}
                className="mt-1 h-4 w-4 border-slate-300 text-nav focus:ring-nav"
              />
              <span className="flex-1 min-w-0">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="text-sm font-bold text-slate-900">{option.label}</span>
                  <span className="text-sm font-bold tabular-nums text-primary">
                    {formatMoney(charge, currency)}
                  </span>
                </span>
                <span className="mt-1 block text-xs text-slate-500">{option.detail}</span>
              </span>
            </label>
          );
        })}

        <p className="mt-3 text-center text-[11px] sm:text-xs text-slate-500 leading-snug">
          Available for eligible addresses/orders only.
        </p>
      </fieldset>
    </section>
  );
}
