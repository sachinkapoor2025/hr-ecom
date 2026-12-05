"use client";

import { usePathname } from "next/navigation";
import { useCurrency, type DisplayCurrency } from "@/lib/currency-context";

function CurrencyButton({
  label,
  active,
  onClick,
  activeClass,
}: {
  label: DisplayCurrency;
  active: boolean;
  onClick: () => void;
  activeClass: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={`Show prices in ${label}`}
      className={`w-11 sm:w-12 py-3 sm:py-3.5 text-[11px] sm:text-xs font-bold tracking-wide text-white transition-colors ${
        active ? activeClass : "bg-slate-800/90 hover:bg-slate-800"
      }`}
    >
      {label}
    </button>
  );
}

/** Compact USD/INR control for the mobile header. The side rail covers product cards on a phone. */
export function MobileCurrencyToggle() {
  const { displayCurrency, setDisplayCurrency } = useCurrency();

  return (
    <div className="mr-0.5 flex overflow-hidden rounded-md border border-slate-200 text-[10px] font-bold leading-none" role="group" aria-label="Currency">
      {(["USD", "INR"] as const).map((label) => {
        const active = displayCurrency === label;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={active}
            aria-label={`Show prices in ${label}`}
            onClick={() => setDisplayCurrency(label)}
            className={`px-1.5 py-1.5 ${
              active
                ? label === "USD"
                  ? "bg-primary text-white"
                  : "bg-[#f88379] text-white"
                : "bg-white text-slate-600"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function CurrencySwitcher() {
  const pathname = usePathname();
  const { displayCurrency, setDisplayCurrency } = useCurrency();

  if (pathname.startsWith("/admin") || pathname.startsWith("/ses-email")) return null;

  // Hide on checkout/cart so the rail does not cover payment badges on mobile.
  if (
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/orders")
  ) {
    return null;
  }

  return (
    <div
      className="fixed right-0 top-1/3 z-30 flex -translate-y-1/2 flex-col overflow-hidden rounded-l-md shadow-lg pointer-events-auto md:top-1/2"
      role="group"
      aria-label="Currency switcher"
    >
      <CurrencyButton
        label="USD"
        active={displayCurrency === "USD"}
        onClick={() => setDisplayCurrency("USD")}
        activeClass="bg-primary"
      />
      <CurrencyButton
        label="INR"
        active={displayCurrency === "INR"}
        onClick={() => setDisplayCurrency("INR")}
        activeClass="bg-[#f88379]"
      />
    </div>
  );
}
