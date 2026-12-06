"use client";

import { useEffect, useMemo, useState } from "react";
import {
  deliveryCalendarMaxDate,
  deliveryCalendarToday,
  deliveryDateBlockReason,
  earliestDeliveryYmd,
  type DeliveryDateMethodId,
} from "@hr-ecom/shared";
import {
  formatPreferredDelivery,
  loadDeliverySelection,
  saveDeliverySelection,
  type DeliverySelection,
} from "@/lib/delivery-selection";
import { rememberCheckoutShippingOption } from "@/lib/checkout-shipping-option";
import { quoteDeliveryMethodCharge } from "@/lib/delivery-shipping";
import { useCurrency } from "@/lib/currency-context";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const METHODS: Record<
  DeliveryDateMethodId,
  { label: string; detail: string }
> = {
  standard: {
    label: "Standard delivery",
    detail: "About 5 business days",
  },
  cake_next_day: {
    label: "Next business day",
    detail: "Cake delivery",
  },
  cake_second_day: {
    label: "Second business day",
    detail: "Cake delivery",
  },
  cake_saturday_next_day: {
    label: "Next Saturday",
    detail: "Saturday cake delivery",
  },
};

function methodsFor(categorySlug: string): DeliveryDateMethodId[] {
  if (categorySlug === "orange-county-cakes") {
    return ["cake_next_day", "cake_second_day", "cake_saturday_next_day"];
  }
  return ["standard"];
}

function monthLabel(year: number, month: number): string {
  return new Date(Date.UTC(year, month, 1)).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function ordinal(day: number): string {
  const mod = day % 100;
  if (mod >= 11 && mod <= 13) return `${day}th`;
  if (mod % 10 === 1) return `${day}st`;
  if (mod % 10 === 2) return `${day}nd`;
  if (mod % 10 === 3) return `${day}rd`;
  return `${day}th`;
}

function earliestLabel(ymd: string): string {
  const day = Number(ymd.slice(8, 10));
  const month = new Date(Date.UTC(Number(ymd.slice(0, 4)), Number(ymd.slice(5, 7)) - 1, day)).toLocaleDateString(
    "en-US",
    { month: "short", timeZone: "UTC" }
  );
  return `${ordinal(day)} ${month}`;
}

export function DeliveryDateCalendar({
  productSlug,
  categorySlug,
  price,
  sku,
  tags,
  image,
  vendorSlug,
  onChange,
}: {
  productSlug: string;
  categorySlug: string;
  price: number;
  sku?: string;
  tags?: string[];
  image?: string;
  vendorSlug?: string;
  onChange: (selection: DeliverySelection | null) => void;
}) {
  const { format, usdInrRate } = useCurrency();
  const methods = methodsFor(categorySlug);
  const chargeLabel = (id: DeliveryDateMethodId) => {
    const charge = quoteDeliveryMethodCharge(
      [
        {
          price,
          quantity: 1,
          productSlug,
          sku,
          categorySlug,
          tags,
          image,
          vendorSlug,
        },
      ],
      id,
      usdInrRate
    );
    return charge > 0 ? format(charge, "USD") : "Free";
  };
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState<DeliveryDateMethodId>(methods[0]!);
  const [selected, setSelected] = useState("");
  const [zip, setZip] = useState("");
  const today = deliveryCalendarToday();
  const max = deliveryCalendarMaxDate();
  const [cursor, setCursor] = useState(() => today.slice(0, 7));

  useEffect(() => {
    const saved = loadDeliverySelection(productSlug);
    if (saved && methods.includes(saved.method)) {
      setMethod(saved.method);
      setSelected(saved.date);
      setCursor(saved.date.slice(0, 7));
      onChange(saved);
      return;
    }
    onChange(null);
    // The product page owns the callback and does not need to retrigger this load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSlug]);

  const year = Number(cursor.slice(0, 4));
  const month = Number(cursor.slice(5, 7)) - 1;
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells = useMemo(() => {
    const blanks = Array.from({ length: firstWeekday }, () => null);
    const days = Array.from({ length: daysInMonth }, (_, index) => {
      const day = index + 1;
      const ymd = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      return { day, ymd, reason: deliveryDateBlockReason(ymd, method) };
    });
    return [...blanks, ...days];
  }, [daysInMonth, firstWeekday, method, month, year]);

  const rememberMethod = (id: DeliveryDateMethodId) => {
    rememberCheckoutShippingOption(id);
  };

  const choose = (ymd: string) => {
    const next = { date: ymd, method };
    setSelected(ymd);
    saveDeliverySelection(productSlug, next);
    rememberMethod(method);
    onChange(next);
    setOpen(false);
  };

  const canPrev = cursor > today.slice(0, 7);
  const canNext = cursor < max.slice(0, 7);

  return (
    <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3">
      <p className="mb-1 text-sm font-semibold text-primary">Schedule delivery</p>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex w-full max-w-xs items-center justify-between rounded-md border border-slate-300 bg-white px-3 py-2 text-left text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-nav"
      >
        <span className={selected ? "text-slate-800" : "text-slate-400"}>
          {selected ? formatPreferredDelivery(selected) : "dd-mm-yyyy"}
        </span>
        <svg className="h-5 w-5 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
      </button>
      <p className="mt-2 text-xs text-slate-500">
        {selected
          ? `Preferred delivery: ${formatPreferredDelivery(selected)}. Shipping: ${chargeLabel(method)}. Arrival can be a little earlier or later.`
          : `Shipping: ${chargeLabel(method)}. Optional — you can also continue without a date.`}
      </p>
      <label className="mt-3 block text-xs font-semibold text-slate-600" htmlFor={`delivery-zip-${productSlug}`}>
        Delivery ZIP
      </label>
      <input
        id={`delivery-zip-${productSlug}`}
        inputMode="numeric"
        autoComplete="postal-code"
        value={zip}
        onChange={(event) => setZip(event.target.value.replace(/\D/g, "").slice(0, 5))}
        placeholder="ZIP code"
        className="mt-1 w-full max-w-xs rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
      />
      <p className="mt-1 text-xs text-slate-500">
        {zip.length === 5
          ? `Delivering to ${zip}. This shipping charge is the same for every US ZIP.`
          : "Enter a US ZIP to confirm delivery. The charge does not change by ZIP."}
      </p>

      {open ? (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-slate-900/40 p-3 sm:items-center" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Select delivery method and date"
            className="flex max-h-[min(92svh,760px)] w-[min(100%,48rem)] min-w-0 flex-col overflow-hidden rounded-xl bg-white p-4 shadow-xl"
          >
            <div className="mb-3 flex shrink-0 items-start justify-between gap-3">
              <h2 className="text-lg font-bold text-primary">Select Delivery Method & Date</h2>
              <button type="button" onClick={() => setOpen(false)} className="rounded px-2 py-1 text-sm text-slate-500 hover:bg-slate-100" aria-label="Close">
                Close
              </button>
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto md:grid-cols-2">
            <div className="min-w-0 space-y-2">
              {methods.map((id) => {
                const info = METHODS[id];
                const earliest = earliestDeliveryYmd(id);
                const active = method === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setMethod(id);
                      rememberMethod(id);
                      if (selected && deliveryDateBlockReason(selected, id)) {
                        setSelected("");
                        saveDeliverySelection(productSlug, null);
                        onChange(null);
                      }
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left ${
                      active ? "border-nav bg-blue-50" : "border-slate-200 bg-white"
                    }`}
                  >
                    <span className="flex items-start gap-2">
                      <span
                        className={`mt-1 h-4 w-4 shrink-0 rounded-full border ${active ? "border-nav bg-nav" : "border-slate-300"}`}
                        aria-hidden
                      />
                      <span>
                        <span className="block text-sm font-semibold text-slate-900">{info.label}</span>
                        <span className="block text-xs text-slate-500">Earliest delivery {earliestLabel(earliest)}</span>
                      </span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-primary">{chargeLabel(id)}</span>
                  </button>
                );
              })}
            </div>
            <div className="min-w-0">
            <div className="mb-2 flex items-center justify-between">
              <button type="button" aria-label="Previous month" disabled={!canPrev} onClick={() => setCursor(shiftMonth(cursor, -1))} className="rounded px-2 py-1 text-lg disabled:opacity-30">
                ‹
              </button>
              <p className="text-sm font-semibold text-slate-800">{monthLabel(year, month)}</p>
              <button type="button" aria-label="Next month" disabled={!canNext} onClick={() => setCursor(shiftMonth(cursor, 1))} className="rounded px-2 py-1 text-lg disabled:opacity-30">
                ›
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500">
              {WEEKDAYS.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {cells.map((cell, index) =>
                cell ? (
                  <button
                    key={cell.ymd}
                    type="button"
                    disabled={Boolean(cell.reason)}
                    aria-label={
                      cell.reason
                        ? `${formatPreferredDelivery(cell.ymd)}. ${cell.reason}`
                        : formatPreferredDelivery(cell.ymd)
                    }
                    onClick={() => choose(cell.ymd)}
                    className={`h-9 rounded-md text-sm ${
                      selected === cell.ymd
                        ? "bg-nav font-semibold text-white"
                        : cell.reason
                          ? "cursor-not-allowed text-slate-300"
                          : "text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    {cell.day}
                  </button>
                ) : (
                  <span key={`blank-${index}`} />
                )
              )}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {method === "cake_saturday_next_day"
                ? "Saturday cake delivery only. U.S. holidays are unavailable."
                : "Saturday, Sunday, and U.S. holidays are unavailable."}
            </p>
            </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function shiftMonth(cursor: string, delta: number): string {
  const year = Number(cursor.slice(0, 4));
  const month = Number(cursor.slice(5, 7)) - 1 + delta;
  const date = new Date(Date.UTC(year, month, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}
