import type { Product } from "@hr-ecom/shared";
import {
  getProductCdnBase,
  incorrectZeroRestockQuantity,
  isRakhiSeasonPaused,
  resolveProductImageUrl,
  sanitizePublicProductCopy,
  sortAvailableProductsFirst,
} from "@hr-ecom/shared";
import { api } from "./api";
import { homeCategoryOrder } from "./site";
import {
  getCatalogProduct,
  getCatalogProducts,
  getCatalogProductsByCategory,
  mergeProductsPreferExisting,
} from "./catalog-fallback";
import { getBlossompotProduct, loadBlossompotProducts } from "./blossompot-catalog";
import {
  getOrangeCountyOccasionProduct,
  isChristmasNewYearOnlyProduct,
  isOrangeCountyOccasionProduct,
  loadOrangeCountyOccasionProducts,
} from "./orange-county-occasion";
/**
 * Prefer last good API price over bundled catalog when the API blips.
 * Catalog JSON has historically diverged from DynamoDB (e.g. Om at $1.50 vs live $14.72)
 * and ISR + year-long stale-while-revalidate kept those wrong prices in HTML/OG tags.
 */
const PRODUCT_MEMORY_TTL_MS = 60 * 60 * 1000; // 1 hour
const productMemoryCache = new Map<string, { product: Product; at: number }>();

/**
 * One-minute product cache. A year-long ISR cache served old prices; no-store
 * made every mobile visit wait on the API. Sixty seconds stays current.
 */
const FRESH_PRODUCT_FETCH = { revalidate: 60 as const };

/** Rows zeroed by the season pause or a bulk inventory clear sell again at the restock quantity. */
function withRecordedRakhiStock(product: Product): Product {
  const quantity = incorrectZeroRestockQuantity(product);
  if (quantity == null) return product;
  return { ...product, inventory: quantity };
}

/** The bundled catalog is the category assignment for flowers, cakes, hampers, and combos. */
function withCatalogCategory(product: Product): Product {
  const catalog = getOrangeCountyOccasionProduct(product.slug) ?? getBlossompotProduct(product.slug);
  if (!catalog?.categorySlug || catalog.categorySlug === product.categorySlug) return product;
  return { ...product, categorySlug: catalog.categorySlug };
}

/** Combo cards and product pages use the flower and cake photos from the catalog. */
function withComboCatalogImages(product: Product): Product {
  const categorized = withCatalogCategory(product);
  if (categorized.categorySlug !== "gift-combos") return categorized;
  const images = getBlossompotProduct(categorized.slug)?.images?.filter(Boolean) ?? [];
  if (images.length === 0) return categorized;
  return { ...categorized, images };
}

function rememberProduct(product: Product): Product {
  const visible = sanitizePublicProductCopy(product);
  productMemoryCache.set(visible.slug, { product: visible, at: Date.now() });
  return visible;
}

function rememberProducts(products: Product[]): Product[] {
  for (const product of products) rememberProduct(product);
  return products;
}

function memoryProduct(slug: string): Product | null {
  const hit = productMemoryCache.get(slug);
  if (!hit) return null;
  if (Date.now() - hit.at > PRODUCT_MEMORY_TTL_MS) return null;
  return hit.product;
}

/** Catalog is OK for vendor/hamper SKUs that may not be in DynamoDB yet. */
function allowCatalogFallback(product: Product): boolean {
  return Boolean(product.vendorSlug) || product.categorySlug === "rakhi-hampers";
}

function isProductMissingError(err: unknown): boolean {
  const message = err instanceof Error ? err.message : String(err ?? "");
  return /not found/i.test(message) || /\(404\)/.test(message);
}

/**
 * Authoritative storefront product: API first for standard SKUs.
 * On API 404 for a bundled catalog slug, fall back so PDPs do not hard-redirect home.
 * Do not fall back on transient API failures — that reintroduced stale catalog prices.
 */
export async function loadProduct(slug: string): Promise<Product | null> {
  try {
    const data = await api<{ product: Product }>(`/products/${slug}`, FRESH_PRODUCT_FETCH);
    if (isRakhiSeasonPaused(data.product)) return null;
    return rememberProduct(withComboCatalogImages(withRecordedRakhiStock(data.product)));
  } catch (err) {
    const stale = memoryProduct(slug);
    if (stale) return stale;

    const occasion = getOrangeCountyOccasionProduct(slug);
    if (occasion && (isProductMissingError(err) || process.env.NODE_ENV !== "production")) {
      return sanitizePublicProductCopy(occasion);
    }

    const blossompot = getBlossompotProduct(slug);
    if (blossompot && (isProductMissingError(err) || process.env.NODE_ENV !== "production")) {
      return sanitizePublicProductCopy(blossompot);
    }

    const catalog = getCatalogProduct(slug);
    if (catalog && (allowCatalogFallback(catalog) || isProductMissingError(err))) {
      if (isRakhiSeasonPaused(catalog)) return null;
      return sanitizePublicProductCopy(catalog);
    }

    if (process.env.NODE_ENV !== "production") {
      if (!catalog || isRakhiSeasonPaused(catalog)) return null;
      return sanitizePublicProductCopy(catalog);
    }
    return null;
  }
}

function productSearchHaystack(product: Product): string {
  return [product.name, product.sku, product.slug, product.description, product.categorySlug, ...(product.tags ?? [])]
    .filter((part) => Boolean(part))
    .join(" ")
    .toLowerCase();
}

/** Local catalog search. Flower, cake, and hamper rows stay searchable when the product API is slow. */
export function searchStorefrontProducts(query: string): Product[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const bySlug = new Map<string, Product>();
  for (const product of [...getCatalogProducts(), ...loadOrangeCountyOccasionProducts(), ...loadBlossompotProducts()]) {
    if (product.published === false || isRakhiSeasonPaused(product)) continue;
    const haystack = productSearchHaystack(product);
    if (!terms.every((term) => haystack.includes(term))) continue;
    bySlug.set(product.slug, sanitizePublicProductCopy(product));
  }
  return [...bySlug.values()];
}

function isOrangeCountyOccasionCategory(category?: string): boolean {
  return (
    category === "orange-county-flowers" ||
    category === "orange-county-hampers" ||
    category === "orange-county-cakes"
  );
}

/**
 * Flower, cake, and hamper grids are built from the bundled catalog.
 * Keep an admin rename, which is stored on the live product, on those cards.
 */
export async function applyLiveProductNames(products: Product[]): Promise<Product[]> {
  const categories = [
    ...new Set(products.map((product) => product.categorySlug).filter((slug): slug is string => Boolean(slug))),
  ];
  const live = new Map<string, Product>();
  await Promise.all(
    categories.map(async (category) => {
      try {
        for (const product of await loadProducts({ category })) live.set(product.slug, product);
      } catch {
        /* The catalog name stays when the product list cannot be loaded. */
      }
    })
  );
  return products.map((product) => {
    const current = live.get(product.slug);
    if (!current?.name) return product;
    return { ...product, name: current.name };
  });
}

/** Shared list loader — same API + cache policy as `loadProduct` (PDP). */
export async function loadProducts(params?: {
  category?: string;
  search?: string;
}): Promise<Product[]> {
  const query = new URLSearchParams();
  if (params?.category) query.set("category", params.category);
  if (params?.search) query.set("search", params.search);
  const qs = query.toString() ? `?${query.toString()}` : "";

  const localSearch = params?.search ? searchStorefrontProducts(params.search) : [];

  try {
    const data = await api<{ products: Product[] }>(`/products${qs}`, {
      ...FRESH_PRODUCT_FETCH,
      signal: params?.search ? AbortSignal.timeout(2500) : undefined,
    });
    const listed = data.products
      .filter((product) => !isRakhiSeasonPaused(product))
      .map(withRecordedRakhiStock);
    const visible = params?.search
      ? listed.filter((product) => {
          const haystack = productSearchHaystack(product);
          return params.search!
            .trim()
            .toLowerCase()
            .split(/\s+/)
            .filter(Boolean)
            .every((term) => haystack.includes(term));
        })
      : isOrangeCountyOccasionCategory(params?.category)
        ? listed.filter((product) => !isChristmasNewYearOnlyProduct(product))
        : listed.filter((product) => !isOrangeCountyOccasionProduct(product));
    return rememberProducts(mergeProductsPreferExisting(visible, localSearch));
  } catch {
    if (params?.search) return localSearch;
    const catalog = params?.category
      ? getCatalogProductsByCategory(params.category)
      : getCatalogProducts();
    return catalog
      .filter((product) => !isRakhiSeasonPaused(product))
      .map((product) => sanitizePublicProductCopy(product));
  }
}

/**
 * Category grids: live API first, then only add missing hamper/catalog SKUs.
 * Never overwrite an API product with bundled catalog prices.
 */
export async function loadProductsByCategory(categorySlug: string): Promise<Product[]> {
  let products: Product[] = [];
  try {
    products = await loadProducts({ category: categorySlug });
  } catch {
    products = [];
  }
  return sortAvailableProductsFirst(
    mergeProductsPreferExisting(products, getCatalogProductsByCategory(categorySlug))
      .filter((product) => !isRakhiSeasonPaused(product))
      .map((product) => sanitizePublicProductCopy(product))
  );
}

export async function loadFeaturedProducts(limit = 10): Promise<Product[]> {
  const products = await loadProducts();
  return products.slice(0, limit);
}

function isPurchasableStorefrontProduct(product: Product): boolean {
  return product.published !== false && !isRakhiSeasonPaused(product) && (product.inventory ?? 0) > 0;
}

/**
 * Products currently shown on the shop: festive categories, in stock, and not
 * paused for the closed Rakhi season.
 */
export async function loadVisibleStorefrontProducts(): Promise<Product[]> {
  const groups = await Promise.all(homeCategoryOrder.map((slug) => loadProductsByCategory(slug)));
  const bySlug = new Map<string, Product>();
  for (const group of groups) {
    for (const product of group) {
      if (!isPurchasableStorefrontProduct(product) || bySlug.has(product.slug)) continue;
      bySlug.set(product.slug, product);
    }
  }
  return [...bySlug.values()];
}

export async function loadRelatedProducts(categorySlug: string, excludeSlug: string): Promise<Product[]> {
  const products = await loadProductsByCategory(categorySlug);
  return products.filter((p) => p.slug !== excludeSlug).slice(0, 5);
}

/** True when at least one image is on the UsaRakhi CDN (not a third-party host that blocks hotlinking). */
export function productHasManagedImages(product: { images?: string[] | null }): boolean {
  let host = "";
  try {
    host = new URL(getProductCdnBase()).host;
  } catch {
    host = "";
  }
  return (product.images ?? []).some((raw) => {
    const url = resolveProductImageUrl(raw);
    if (!url) return false;
    if (url.startsWith("/uploads/") || url.startsWith("/products/") || url.startsWith("/blog/")) return true;
    try {
      return Boolean(host) && new URL(url).host === host;
    } catch {
      return false;
    }
  });
}

/**
 * Location landings use the same festive catalog as the shop.
 * The full product scan also includes vendor SKUs whose image hosts return 403,
 * which rendered as empty cards on city pages.
 */
export async function loadLocationPageProducts(_citySlug: string): Promise<Product[]> {
  const { loadStorefrontSections } = await import("./storefront-sections");
  const sections = await loadStorefrontSections();
  const bySlug = new Map<string, Product>();
  for (const section of sections) {
    for (const product of section.products) {
      if (!bySlug.has(product.slug)) bySlug.set(product.slug, product);
    }
  }
  return [...bySlug.values()];
}

/** Prefer catalog slugs at build time — avoids CI/API rate-limit prerender failures. */
export function getStaticProductSlugs(): string[] {
  const fromCatalog = getCatalogProducts().map((p) => p.slug);
  if (fromCatalog.length > 0) return fromCatalog;
  return [];
}
