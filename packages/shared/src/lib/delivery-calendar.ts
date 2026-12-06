import { calendarDayKeyAmericaNy } from "./early-bird";

/** How far ahead a customer can request delivery. */
export const DELIVERY_CALENDAR_HORIZON_DAYS = 90;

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
] as const;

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
  return ymdAddCalendarDays(deliveryCalendarToday(now), DELIVERY_CALENDAR_HORIZON_DAYS);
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
  if (method === "cake_next_day") return skipToAvailable(addWeekdaysYmd(today, 1), false);
  if (method === "cake_second_day") return skipToAvailable(addWeekdaysYmd(today, 2), false);
  return skipToAvailable(addWeekdaysYmd(today, 5), false);
}

export function deliveryDateBlockReason(
  ymd: string,
  method: DeliveryDateMethodId = "standard",
  now = new Date()
): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return "Choose a valid date";
  const today = deliveryCalendarToday(now);
  const max = deliveryCalendarMaxDate(now);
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

/** A saved date is kept when it fits any method the store actually offers. */
export function isAcceptedPreferredDeliveryDate(ymd: string, now = new Date()): boolean {
  return DELIVERY_DATE_METHODS.some((method) => isSelectableDeliveryDate(ymd, method, now));
}
