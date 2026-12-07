import {
  calendarDayKeyAmericaNy,
  SCHEDULE_DELIVERY_HORIZON_DAYS,
  scheduleDeliveryMaxDate,
} from "./early-bird";

/** How far ahead a customer can request delivery. */
export const DELIVERY_CALENDAR_HORIZON_DAYS = SCHEDULE_DELIVERY_HORIZON_DAYS;

/**
 * U.S. federal holidays and observed weekdays in the calendar window.
 * Saturday and Sunday are already blocked, except paid Saturday cake delivery.
 */
const US_DELIVERY_HOLIDAYS = new Set([
  "2026-12-25",
  "2027-01-01",
  "2027-01-18",
  "2027-02-15",
  "2027-05-31",
  "2027-06-18",
  "2027-07-05",
  "2027-09-06",
  "2027-11-11",
  "2027-11-25",
  "2027-12-24",
]);

export const DELIVERY_DATE_METHODS = [
  "standard",
  "cake_next_day",
  "cake_second_day",
  "cake_saturday_next_day",
  "next_day",
  "within_3_days",
  "within_5_days",
  "later",
] as const;

/** Date-window delivery, matching the storefront calendar tiers. */
export const DELIVERY_DATE_TIERS = ["next_day", "within_3_days", "within_5_days", "later"] as const;
export type DeliveryDateTier = (typeof DELIVERY_DATE_TIERS)[number];

/** Per gift. Later dates and delivery within 5 days stay free. */
export const NEXT_DAY_SHIPPING_USD = 18;
export const WITHIN_3_DAYS_SHIPPING_USD = 16;
export const WITHIN_5_DAYS_SHIPPING_USD = 0;

export function isDeliveryDateTier(value: string): value is DeliveryDateTier {
  return (DELIVERY_DATE_TIERS as readonly string[]).includes(value);
}

export function isDeliveryClosedDay(ymd: string): boolean {
  return isDeliveryWeekend(ymd) || isUsDeliveryHoliday(ymd);
}

export type DeliveryDateMethodId = (typeof DELIVERY_DATE_METHODS)[number];

export function isDeliveryDateMethodId(value: string): value is DeliveryDateMethodId {
  return (DELIVERY_DATE_METHODS as readonly string[]).includes(value);
}

export function deliveryCalendarToday(now = new Date()): string {
  return calendarDayKeyAmericaNy(now);
}

export function ymdAddCalendarDays(ymd: string, days: number): string {
  const [year, month, day] = ymd.split("-").map(Number);
  const date = new Date(Date.UTC(year!, (month ?? 1) - 1, (day ?? 1) + days, 16));
  return calendarDayKeyAmericaNy(date);
}

export function deliveryCalendarMaxDate(now = new Date()): string {
  return scheduleDeliveryMaxDate(now);
}

export function weekdayOfYmd(ymd: string): number {
  const [year, month, day] = ymd.split("-").map(Number);
  return new Date(Date.UTC(year!, (month ?? 1) - 1, day ?? 1)).getUTCDay();
}

export function isDeliveryWeekend(ymd: string): boolean {
  const day = weekdayOfYmd(ymd);
  return day === 0 || day === 6;
}

export function isUsDeliveryHoliday(ymd: string): boolean {
  return US_DELIVERY_HOLIDAYS.has(ymd);
}

function addWeekdaysYmd(ymd: string, days: number): string {
  let cursor = ymd;
  let added = 0;
  while (added < days) {
    cursor = ymdAddCalendarDays(cursor, 1);
    if (!isDeliveryWeekend(cursor)) added += 1;
  }
  return cursor;
}

function skipToAvailable(ymd: string, saturdayOk: boolean): string {
  let cursor = ymd;
  for (let i = 0; i < 21; i += 1) {
    const saturday = weekdayOfYmd(cursor) === 6;
    const blockedWeekend = isDeliveryWeekend(cursor) && !(saturdayOk && saturday);
    if (!blockedWeekend && !isUsDeliveryHoliday(cursor)) return cursor;
    cursor = ymdAddCalendarDays(cursor, saturdayOk ? 7 : 1);
  }
  return cursor;
}

export function nextSaturdayYmd(now = new Date()): string {
  const today = deliveryCalendarToday(now);
  const day = weekdayOfYmd(today);
  const delta = day === 6 ? 0 : (6 - day + 7) % 7;
  return skipToAvailable(ymdAddCalendarDays(today, delta), true);
}

/** Earliest date a customer can request for this delivery method. */
export function earliestDeliveryYmd(method: DeliveryDateMethodId, now = new Date()): string {
  const today = deliveryCalendarToday(now);
  if (method === "cake_saturday_next_day") return nextSaturdayYmd(now);
  if (method === "cake_next_day" || method === "next_day") return skipToAvailable(addWeekdaysYmd(today, 1), false);
  if (method === "cake_second_day") return skipToAvailable(addWeekdaysYmd(today, 2), false);
  if (isDeliveryDateTier(method)) return earliestTierDate(method, now);
  return skipToAvailable(addWeekdaysYmd(today, 5), false);
}

function openDeliveryDays(now = new Date()): Array<{ ymd: string; days: number }> {
  const today = deliveryCalendarToday(now);
  const max = deliveryCalendarMaxDate(now);
  const days: Array<{ ymd: string; days: number }> = [];
  let cursor = ymdAddCalendarDays(today, 1);
  while (cursor <= max) {
    if (!isDeliveryClosedDay(cursor)) {
      const [year, month, day] = today.split("-").map(Number);
      const [iy, im, id] = cursor.split("-").map(Number);
      const diff = Math.round(
        (Date.UTC(iy!, (im ?? 1) - 1, id ?? 1) - Date.UTC(year!, (month ?? 1) - 1, day ?? 1)) / 86400000
      );
      days.push({ ymd: cursor, days: diff });
    }
    cursor = ymdAddCalendarDays(cursor, 1);
  }
  return days;
}

/** First open day for each priced window. The first open day is next-day. */
export function deliveryTierEarliestDates(now = new Date()): Array<{ tier: DeliveryDateTier; earliest: string }> {
  const open = openDeliveryDays(now);
  const assigned = new Map<string, DeliveryDateTier>();
  const assign = (ymd: string | undefined, tier: DeliveryDateTier) => {
    if (ymd && !assigned.has(ymd)) assigned.set(ymd, tier);
  };
  assign(open[0]?.ymd, "next_day");
  const within3 = open.filter((day) => day.days >= 2 && day.days <= 3 && !assigned.has(day.ymd));
  if (within3.length > 0) {
    for (const day of within3) assign(day.ymd, "within_3_days");
  } else {
    assign(open.find((day) => day.days > 3 && !assigned.has(day.ymd))?.ymd, "within_3_days");
  }
  const within5 = open.filter((day) => day.days >= 4 && day.days <= 5 && !assigned.has(day.ymd));
  if (within5.length > 0) {
    for (const day of within5) assign(day.ymd, "within_5_days");
  } else {
    assign(open.find((day) => day.days > 5 && !assigned.has(day.ymd))?.ymd, "within_5_days");
  }
  const earliest = new Map<DeliveryDateTier, string>();
  for (const day of open) {
    const tier = assigned.get(day.ymd) ?? "later";
    if (!earliest.has(tier)) earliest.set(tier, day.ymd);
  }
  return DELIVERY_DATE_TIERS.filter((tier) => earliest.has(tier)).map((tier) => ({
    tier,
    earliest: earliest.get(tier)!,
  }));
}

function earliestTierDate(tier: DeliveryDateTier, now = new Date()): string {
  return deliveryTierEarliestDates(now).find((row) => row.tier === tier)?.earliest ?? deliveryCalendarMaxDate(now);
}

export function deliveryDateShippingTier(ymd: string, now = new Date()): DeliveryDateTier {
  const open = openDeliveryDays(now);
  const assigned = new Map<string, DeliveryDateTier>();
  const assign = (date: string | undefined, tier: DeliveryDateTier) => {
    if (date && !assigned.has(date)) assigned.set(date, tier);
  };
  assign(open[0]?.ymd, "next_day");
  const within3 = open.filter((day) => day.days >= 2 && day.days <= 3 && !assigned.has(day.ymd));
  if (within3.length > 0) for (const day of within3) assign(day.ymd, "within_3_days");
  else assign(open.find((day) => day.days > 3 && !assigned.has(day.ymd))?.ymd, "within_3_days");
  const within5 = open.filter((day) => day.days >= 4 && day.days <= 5 && !assigned.has(day.ymd));
  if (within5.length > 0) for (const day of within5) assign(day.ymd, "within_5_days");
  else assign(open.find((day) => day.days > 5 && !assigned.has(day.ymd))?.ymd, "within_5_days");
  return assigned.get(ymd) ?? "later";
}

export function deliveryDateShippingUsd(tier: DeliveryDateTier): number {
  if (tier === "next_day") return NEXT_DAY_SHIPPING_USD;
  if (tier === "within_3_days") return WITHIN_3_DAYS_SHIPPING_USD;
  return WITHIN_5_DAYS_SHIPPING_USD;
}

export function deliveryDateShippingLabel(tier: DeliveryDateTier): string {
  if (tier === "next_day") return "Next-day delivery";
  if (tier === "within_3_days") return "Delivery within 3 days";
  if (tier === "within_5_days") return "Delivery within 5 days";
  return "Scheduled delivery";
}

export function datedDeliveryShippingUsd(
  items: Array<{ quantity: number; preferredDeliveryDate?: string | null }>,
  now = new Date()
): number | null {
  let total = 0;
  let dated = 0;
  for (const item of items) {
    const date = item.preferredDeliveryDate?.trim();
    if (!date || !isAcceptedPreferredDeliveryDate(date, now)) continue;
    dated += 1;
    total += deliveryDateShippingUsd(deliveryDateShippingTier(date, now)) * Math.max(0, item.quantity);
  }
  return dated > 0 ? total : null;
}

export function deliveryDateBlockReason(
  ymd: string,
  method: DeliveryDateMethodId = "standard",
  now = new Date()
): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return "Choose a valid date";
  const today = deliveryCalendarToday(now);
  const max = deliveryCalendarMaxDate(now);
  if (isDeliveryDateTier(method)) {
    if (ymd < today) return "Choose a delivery date from today onward";
    if (ymd === today) return "Same-day delivery is not available";
    if (isDeliveryWeekend(ymd)) return "No delivery on Saturday or Sunday";
    if (isUsDeliveryHoliday(ymd)) return "No delivery on this U.S. holiday";
    const tier = deliveryDateShippingTier(ymd, now);
    if (tier === "later") return "Choose next-day, 3-day, or 5-day delivery";
    return null;
  }
  const earliest = earliestDeliveryYmd(method, now);
  if (ymd < today || ymd < earliest) return "Outside the delivery window";
  if (ymd > max) return "Outside the delivery window";
  if (method === "cake_saturday_next_day") {
    if (weekdayOfYmd(ymd) !== 6) return "This delivery is available on Saturday";
    if (isUsDeliveryHoliday(ymd)) return "No delivery on this U.S. holiday";
    return null;
  }
  if (isDeliveryWeekend(ymd)) return "No delivery on Saturday or Sunday";
  if (isUsDeliveryHoliday(ymd)) return "No delivery on this U.S. holiday";
  return null;
}

export function isSelectableDeliveryDate(
  ymd: string,
  method: DeliveryDateMethodId = "standard",
  now = new Date()
): boolean {
  return deliveryDateBlockReason(ymd, method, now) === null;
}

/**
 * Next-day, within-3-days, or within-5-days date, measured from today.
 * Weekends, U.S. holidays, past dates, and dates outside those windows are excluded.
 */
export function acceptedStorefrontDeliveryTier(ymd: string, now = new Date()): DeliveryDateTier | null {
  if (deliveryDateBlockReason(ymd, "next_day", now)) return null;
  const tier = deliveryDateShippingTier(ymd, now);
  return tier === "later" ? null : tier;
}

/** Why a checkout delivery date cannot be used. Null means Razorpay can proceed. */
export function preferredDeliveryDateError(ymd: string, now = new Date()): string | null {
  if (isAcceptedPreferredDeliveryDate(ymd, now)) return null;
  return deliveryDateBlockReason(ymd, "next_day", now) ?? "That delivery date is not available";
}

/** A saved date is kept when it is one of the three delivery windows, or the exact cake delivery day. */
export function isAcceptedPreferredDeliveryDate(ymd: string, now = new Date()): boolean {
  if (acceptedStorefrontDeliveryTier(ymd, now)) return true;
  return (["cake_next_day", "cake_second_day", "cake_saturday_next_day"] as const).some(
    (method) => ymd === earliestDeliveryYmd(method, now) && isSelectableDeliveryDate(ymd, method, now)
  );
}
