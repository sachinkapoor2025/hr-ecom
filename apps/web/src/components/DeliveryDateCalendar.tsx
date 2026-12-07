"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  deliveryCalendarMaxDate,
  deliveryCalendarToday,
  deliveryDateBlockReason,
  deliveryDateShippingLabel,
  deliveryDateShippingTier,
  deliveryDateShippingUsd,
  deliveryTierEarliestDates,
  type DeliveryDateTier,
} from "@hr-ecom/shared";
import {
  formatPreferredDelivery,
  loadDeliverySelection,
  saveDeliverySelection,
  type DeliverySelection,
} from "@/lib/delivery-selection";
import { useCurrency } from "@/lib/currency-context";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function dateButtonLabel(ymd: string): string {
  const [year, month, day] = ymd.split("-");
  return `${day}-${month}-${year}`;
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
  onChange,
  dialogOnly = false,
  onClose,
  onConfirm,
  confirmLabel = "Done",
  confirmPending = false,
  notice,
}: {
  productSlug: string;
  categorySlug: string;
  price: number;
  sku?: string;
  tags?: string[];
  image?: string;
  vendorSlug?: string;
  onChange: (selection: DeliverySelection | null) => void;
  /** Open the date dialog immediately and hide the inline field. Used from product cards. */
  dialogOnly?: boolean;
  onClose?: () => void;
  onConfirm?: (selection: DeliverySelection) => void;
  confirmLabel?: string;
  confirmPending?: boolean;
  notice?: string;
}) {
  const { format } = useCurrency();
  const tiers = useMemo(
    () => deliveryTierEarliestDates().filter((row) => row.tier !== "later"),
    []
  );
  const chargeLabel = (tier: DeliveryDateTier) => {
    const charge = deliveryDateShippingUsd(tier);
    return charge > 0 ? format(charge, "USD") : "Free";
  };
  const [open, setOpen] = useState(dialogOnly);
  const [method, setMethod] = useState<DeliveryDateTier>(tiers[0]?.tier ?? "next_day");
  const [selected, setSelected] = useState("");
  const [zip, setZip] = useState("");
  const today = deliveryCalendarToday();
  const max = deliveryCalendarMaxDate();
  const [cursor, setCursor] = useState(() => today.slice(0, 7));

  useEffect(() => {
    const saved = loadDeliverySelection(productSlug);
    if (saved && (saved.method === "next_day" || saved.method === "within_3_days" || saved.method === "within_5_days" || saved.method === "later")) {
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
      return { day, ymd, reason: deliveryDateBlockReason(ymd, "next_day") };
    });
    return [...blanks, ...days];
  }, [daysInMonth, firstWeekday, month, year]);

  const choose = (ymd: string, close: boolean) => {
    const tier = deliveryDateShippingTier(ymd);
    const next = { date: ymd, method: tier };
    setMethod(tier);
    setSelected(ymd);
    saveDeliverySelection(productSlug, next);
    onChange(next);
    if (close) setOpen(false);
  };

  const canPrev = cursor > today.slice(0, 7);
  const canNext = cursor < max.slice(0, 7);

  const closeDialog = () => {
    setOpen(false);
    onClose?.();
  };

  const confirmSelection = () => {
    if (!selected || confirmPending) return;
    onConfirm?.({ date: selected, method });
    if (!onConfirm) closeDialog();
  };

  const dialog = open ? (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-slate-900/40 p-3 sm:items-center" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Select delivery method and date"
            className="flex max-h-[min(92svh,760px)] w-full max-w-3xl min-w-0 flex-col overflow-hidden rounded-2xl bg-white p-4 shadow-xl"
          >
            <div className="mb-3 flex shrink-0 items-start justify-between gap-3">
              <h2 className="text-lg font-bold text-primary">Select Delivery Method & Date</h2>
              <button type="button" onClick={closeDialog} className="rounded px-2 py-1 text-sm text-slate-500 hover:bg-slate-100" aria-label="Close">
                Close
              </button>
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto md:grid-cols-2">
            <div className="min-w-0 space-y-2">
              {tiers.map((row) => {
                return (
                  <button
                    key={row.tier}
                    type="button"
                    aria-pressed={Boolean(selected) && method === row.tier}
                    onClick={() => choose(row.earliest, false)}
                    className={`flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left ${
                      selected && method === row.tier ? "bg-[#f3f6e8]" : "hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        selected && method === row.tier ? "border-[#3d8f4a] bg-[#3d8f4a]" : "border-slate-300 bg-white"
                      }`}
                      aria-hidden
                    >
                      {selected && method === row.tier ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-3">
                        <span className="font-semibold text-slate-900">{deliveryDateShippingLabel(row.tier)}</span>
                        <span className="shrink-0 font-semibold text-slate-900">{chargeLabel(row.tier)}</span>
                      </span>
                      <span className="mt-0.5 block text-sm text-slate-500">Earliest Delivery {earliestLabel(row.earliest)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="min-w-0 rounded-xl bg-[#f7f6f2] p-3">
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
                    onClick={() => choose(cell.ymd, false)}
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
            <p className="mt-3 text-center text-xs text-slate-500">Saturday and Sunday are unavailable.</p>
            </div>
            </div>
            <div className="mt-4 flex shrink-0 flex-col gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-end">
              <p className={`text-sm sm:mr-auto ${notice ? "text-red-600" : "text-slate-600"}`}>
                {notice
                  ? notice
                  : selected
                    ? `${formatPreferredDelivery(selected)} · ${deliveryDateShippingLabel(method)} · ${chargeLabel(method)}`
                    : "Select a delivery date"}
              </p>
              <button
                type="button"
                disabled={!selected || confirmPending}
                onClick={confirmSelection}
                className="rounded-lg bg-nav px-5 py-2.5 text-sm font-semibold text-white hover:bg-nav/90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {confirmPending ? "Adding..." : confirmLabel}
              </button>
            </div>
          </div>
        </div>
  ) : null;

  const dialogNode =
    dialog && typeof document !== "undefined" ? createPortal(dialog, document.body) : dialog;

  if (dialogOnly) return dialogNode;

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
          {selected ? dateButtonLabel(selected) : "dd-mm-yyyy"}
        </span>
        <svg className="h-5 w-5 shrink-0 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
      </button>
      <p className="mt-2 text-xs text-slate-500">
        {selected
          ? `Preferred delivery: ${formatPreferredDelivery(selected)} · ${deliveryDateShippingLabel(method)} · ${chargeLabel(method)}`
          : "Optional — you can also set this at checkout."}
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
      {dialogNode}
    </div>
  );
}

function shiftMonth(cursor: string, delta: number): string {
  const year = Number(cursor.slice(0, 4));
  const month = Number(cursor.slice(5, 7)) - 1 + delta;
  const date = new Date(Date.UTC(year, month, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}
