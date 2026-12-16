import { isRakhiContentHidden, isRakhiPublicPath } from "@hr-ecom/shared";
import { categoryHref } from "@/lib/category-urls";
import { locationPublicPath } from "@/lib/content/seo-data";

/** In-content links on a public page. Menus, the site footer, and product grids are separate. */
export const MIN_CONTEXTUAL_LINKS = 3;
export const MAX_CONTEXTUAL_LINKS = 5;

export type ContextualLink = {
  /** Exact words to link, as they appear in the copy. */
  phrase: string;
  href: string;
};

type Candidate = {
  phrase: string;
  href: string;
  /** 1 = shop and guide targets. 2 = shipping phrases and city names, used only if slots remain. */
  priority: number;
};

/**
 * Head keywords for the pages we want to rank. Longer phrases are matched first.
 * Each destination is linked once per page.
 */
export const mainContentLinks: readonly ContextualLink[] = [
  { phrase: "Christmas gifts to the USA", href: "/christmas-gifts-to-usa" },
  { phrase: "Christmas gifts to USA", href: "/christmas-gifts-to-usa" },
  { phrase: "send Christmas gifts to the USA", href: "/christmas-gifts-to-usa" },
  { phrase: "send Christmas gifts to USA", href: "/christmas-gifts-to-usa" },
  { phrase: "Christmas gifts", href: "/christmas-gifts-to-usa" },
  { phrase: "send Christmas gifts from India", href: "/send-christmas-gifts-from-india" },
  { phrase: "Christmas gifts from India", href: "/send-christmas-gifts-from-india" },
  { phrase: "Christmas hampers to the USA", href: "/hampers-to-usa" },
  { phrase: "Christmas hampers to USA", href: "/hampers-to-usa" },
  { phrase: "hampers to the USA", href: "/hampers-to-usa" },
  { phrase: "hampers to USA", href: "/hampers-to-usa" },
  { phrase: "Christmas hampers", href: "/hampers-to-usa" },
  { phrase: "gift hampers", href: "/hampers-to-usa" },
  { phrase: "Christmas flowers to the USA", href: "/flower-to-usa" },
  { phrase: "Christmas flowers to USA", href: "/flower-to-usa" },
  { phrase: "flowers to the USA", href: "/flower-to-usa" },
  { phrase: "flowers to USA", href: "/flower-to-usa" },
  { phrase: "Christmas flowers", href: "/flower-to-usa" },
  { phrase: "Christmas cakes to the USA", href: "/cakes-to-usa" },
  { phrase: "Christmas cakes to USA", href: "/cakes-to-usa" },
  { phrase: "cakes to the USA", href: "/cakes-to-usa" },
  { phrase: "cakes to USA", href: "/cakes-to-usa" },
  { phrase: "Christmas cakes", href: "/cakes-to-usa" },
  { phrase: "New Year gifts to the USA", href: "/new-year-gifts-to-usa" },
  { phrase: "New Year gifts to USA", href: "/new-year-gifts-to-usa" },
  { phrase: "New Year gifts", href: "/new-year-gifts-to-usa" },
  { phrase: "gift combos to USA", href: "/combo-to-usa" },
  { phrase: "flower and cake combos to USA", href: "/combo-to-usa" },
  { phrase: "flower and cake combo", href: "/combo-to-usa" },
  { phrase: "Valentine's Day gifts to USA", href: "/valentines-day-gifts-to-usa" },
  { phrase: "Valentine's Day gifts", href: "/valentines-day-gifts-to-usa" },
];

const CANDIDATES: Candidate[] = mainContentLinks.map((link) => ({ ...link, priority: 1 }));

export function hashString(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function normalizeHref(href: string): string {
  const path = href.split("?")[0] ?? href;
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path || "/";
}

export function findPhrase(text: string, phrase: string): { start: number; end: number; anchor: string } | null {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`(?:^|[^A-Za-z0-9])(${escaped})(?=$|[^A-Za-z0-9])`, "i").exec(text);
  if (!match || match[1] == null || match.index == null) return null;
  const anchor = match[1];
  const start = match.index + match[0].lastIndexOf(anchor);
  return { start, end: start + anchor.length, anchor };
}

function hrefAllowed(href: string, selfHref: string, blocked: Set<string>): boolean {
  const path = normalizeHref(href);
  if (!path.startsWith("/")) return false;
  if (path === normalizeHref(selfHref)) return false;
  if (blocked.has(path)) return false;
  if (isRakhiContentHidden() && isRakhiPublicPath(path)) return false;
  return true;
}

export function pickTopicalLinks(
  text: string,
  options: {
    selfHref: string;
    max?: number;
    salt?: number;
    blockedHrefs?: readonly string[];
    preferHrefs?: readonly string[];
  }
): ContextualLink[] {
  const max = options.max ?? MAX_CONTEXTUAL_LINKS;
  if (max <= 0 || !text.trim() || CANDIDATES.length === 0) return [];
  const blocked = new Set((options.blockedHrefs ?? []).map(normalizeHref));
  const prefer = new Set((options.preferHrefs ?? []).map(normalizeHref));

  const spans: { start: number; end: number; href: string; anchor: string; priority: number }[] = [];
  const hrefUsed = new Set<string>();
  const ordered = [...CANDIDATES].sort((a, b) => b.phrase.length - a.phrase.length || a.priority - b.priority);

  for (const candidate of ordered) {
    if (!hrefAllowed(candidate.href, options.selfHref, blocked)) continue;
    const path = normalizeHref(candidate.href);
    if (hrefUsed.has(path)) continue;
    const found = findPhrase(text, candidate.phrase);
    if (!found) continue;
    if (spans.some((span) => found.start < span.end && found.end > span.start)) continue;
    spans.push({ ...found, href: candidate.href, priority: candidate.priority });
    hrefUsed.add(path);
  }

  const chosen: ContextualLink[] = [];
  const anchors = new Set<string>();
  const hrefs = new Set<string>();

  const take = (group: typeof spans) => {
    for (const span of group) {
      if (chosen.length >= max) return;
      const anchorKey = span.anchor.toLowerCase().replace(/\s+/g, " ");
      const path = normalizeHref(span.href);
      if (anchors.has(anchorKey) || hrefs.has(path)) continue;
      anchors.add(anchorKey);
      hrefs.add(path);
      chosen.push({ phrase: span.anchor, href: span.href });
    }
  };

  const priority1 = spans.filter((span) => span.priority === 1);
  const preferred = priority1.filter((span) => prefer.has(normalizeHref(span.href)));
  const rest = priority1.filter((span) => !prefer.has(normalizeHref(span.href)));
  const offset = rest.length ? (options.salt ?? 0) % rest.length : 0;
  take(preferred);
  take(rest.slice(offset).concat(rest.slice(0, offset)));
  if (chosen.length < max) {
    const priority2 = spans.filter((span) => span.priority === 2);
    const offset2 = priority2.length ? (options.salt ?? 0) % priority2.length : 0;
    take(priority2.slice(offset2).concat(priority2.slice(0, offset2)));
  }
  return chosen;
}

export function locationEditorialLinks(
  slug: string,
  text: string,
  options?: {
    nearby?: ContextualLink | null;
    /** Kept so existing callers compile. Extra city and support links are not rendered. */
    extraReserved?: number;
    blockedHrefs?: readonly string[];
  }
): {
  topical: ContextualLink[];
  cycle: ContextualLink | null;
  nearby: ContextualLink | null;
  extras: ContextualLink[];
} {
  const topical = pickTopicalLinks(text, {
    selfHref: locationPublicPath(slug),
    max: MAX_CONTEXTUAL_LINKS,
    salt: hashString(slug),
    blockedHrefs: options?.blockedHrefs,
  });
  return { topical, cycle: null, nearby: null, extras: [] };
}

const PRODUCT_EXPLORE_LINKS: ContextualLink[] = [
  { phrase: "Christmas gifts to USA", href: "/christmas-gifts-to-usa" },
  { phrase: "Hampers to USA", href: "/hampers-to-usa" },
  { phrase: "Christmas flowers to USA", href: "/flower-to-usa" },
  { phrase: "Christmas cakes to USA", href: "/cakes-to-usa" },
];

export function productExploreLinks(productSlug?: string, categorySlug?: string | null): ContextualLink[] {
  const self = new Set<string>();
  if (categorySlug) self.add(normalizeHref(categoryHref(categorySlug)));
  if (productSlug) self.add(normalizeHref(`/products/${productSlug}`));
  return PRODUCT_EXPLORE_LINKS.filter((link) => !self.has(normalizeHref(link.href)));
}

export function blogInlineLinks(slug: string, text: string): ContextualLink[] {
  return pickTopicalLinks(text, {
    selfHref: `/blog/${slug}`,
    max: MAX_CONTEXTUAL_LINKS,
    salt: hashString(slug),
  });
}

/** No extra link row. Category words in the article are the only in-content links. */
export function blogFallbackLinks(_slug: string, _inline: readonly ContextualLink[]): ContextualLink[] {
  return [];
}

export function categoryInlineLinks(slug: string, text: string): ContextualLink[] {
  return pickTopicalLinks(text, {
    selfHref: categoryHref(slug),
    max: MAX_CONTEXTUAL_LINKS - 1,
    salt: hashString(slug),
    blockedHrefs: ["/contact"],
  });
}
