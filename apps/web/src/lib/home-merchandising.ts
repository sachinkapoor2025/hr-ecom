import type { Product } from "@hr-ecom/shared";
import { categorySlugFromPublicSlug } from "@/lib/category-urls";
import { countryGiftPages, type CountryGiftId } from "@/lib/content/country-gift-pages";

export function categorySlugsForCountry(id: CountryGiftId): string[] {
  const slugs: string[] = [];
  for (const category of countryGiftPages[id].categories) {
    const publicSlug = category.href.replace(/^\//, "").replace(/\/$/, "");
    const internal = categorySlugFromPublicSlug(publicSlug);
    if (internal && !slugs.includes(internal)) slugs.push(internal);
  }
  return slugs;
}

/** One product per category. In-stock products come first. Slugs in `used` are skipped. */
export function pickOneProductPerCategory(
  products: Product[],
  categorySlugs: readonly string[],
  used: Set<string>
): Product[] {
  const picked: Product[] = [];
  for (const categorySlug of categorySlugs) {
    const inCategory = products.filter(
      (product) => product.published !== false && product.categorySlug === categorySlug && !used.has(product.slug)
    );
    const product =
      inCategory.find((item) => (item.inventory ?? 0) > 0 && item.images?.[0]) ??
      inCategory.find((item) => item.images?.[0]) ??
      inCategory[0];
    if (!product) continue;
    used.add(product.slug);
    picked.push(product);
  }
  return picked;
}

/** One published product from every category that still has a product left. */
export function pickFallbackByCategory(products: Product[], used: Set<string>): Product[] {
  const slugs: string[] = [];
  for (const product of products) {
    if (product.published === false || !product.categorySlug) continue;
    if (!slugs.includes(product.categorySlug)) slugs.push(product.categorySlug);
  }
  return pickOneProductPerCategory(products, slugs, used);
}
