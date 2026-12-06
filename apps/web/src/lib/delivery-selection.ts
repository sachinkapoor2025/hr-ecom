import {
  isAcceptedPreferredDeliveryDate,
  isDeliveryDateMethodId,
  type DeliveryDateMethodId,
} from "@hr-ecom/shared";

const KEY = "usarakhi_delivery_selection";

export type DeliverySelection = {
  date: string;
  method: DeliveryDateMethodId;
};

function readAll(): Record<string, DeliverySelection> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, DeliverySelection>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function loadDeliverySelection(productSlug: string): DeliverySelection | null {
  const saved = readAll()[productSlug];
  if (!saved?.date || !isDeliveryDateMethodId(saved.method)) return null;
  if (!isAcceptedPreferredDeliveryDate(saved.date)) return null;
  return saved;
}

export function saveDeliverySelection(productSlug: string, selection: DeliverySelection | null): void {
  if (typeof window === "undefined") return;
  const all = readAll();
  if (!selection) delete all[productSlug];
  else all[productSlug] = selection;
  localStorage.setItem(KEY, JSON.stringify(all));
}

export function formatPreferredDelivery(ymd: string): string {
  const [year, month, day] = ymd.split("-").map(Number);
  return new Date(Date.UTC(year!, (month ?? 1) - 1, day ?? 1)).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
