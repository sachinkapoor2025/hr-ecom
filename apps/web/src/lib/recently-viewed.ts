const STORAGE_KEY = "usarakhi-recently-viewed";
const MAX_ITEMS = 12;

function readSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((slug): slug is string => typeof slug === "string" && slug.length > 0);
  } catch {
    return [];
  }
}

/** Most recent first. Stores product slugs only, in this browser. */
export function readRecentlyViewedSlugs(): string[] {
  return readSlugs().slice(0, MAX_ITEMS);
}

export function rememberRecentlyViewed(slug: string): void {
  const trimmed = slug.trim();
  if (!trimmed || typeof window === "undefined") return;
  const next = [trimmed, ...readSlugs().filter((item) => item !== trimmed)].slice(0, MAX_ITEMS);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* private mode or a full quota — browsing can continue */
  }
}
