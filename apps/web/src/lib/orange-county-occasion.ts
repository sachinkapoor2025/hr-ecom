import {
  isOrangeCountyOccasionProduct,
  prepareStorefrontProducts,
  stripVendorPrivateFields,
  type Product,
} from "@hr-ecom/shared";
import catalog from "@/data/orange-county-occasion-products.json";
import { productHasListingImage } from "@/lib/product-listing";

type CatalogFile = { products: Product[] };

const products = prepareStorefrontProducts(
  ((catalog as unknown as CatalogFile).products ?? []).map(
    (product) => stripVendorPrivateFields(product) as Product
  )
);

export function loadOrangeCountyOccasionProducts(): Product[] {
  return products;
}

/** Christmas and New Year catalogue rows that must not appear on Valentine, homepage, or country pages. */
export function isChristmasNewYearOnlyProduct(product: { tags?: string[] | null }): boolean {
  const tags = product.tags ?? [];
  const holiday = tags.includes("occasion-christmas") || tags.includes("occasion-new-year");
  return holiday && !tags.includes("occasion-valentines");
}

export type OccasionCatalogScope = "christmas" | "new-year" | "valentine" | "storefront";

/** Recently uploaded occasion gifts that have a photo. Blank cards stay off the page. Combos stay on the combo page. */
export function loadPicturedOrangeCountyOccasionProducts(scope?: OccasionCatalogScope): Product[] {
  return products.filter(productHasListingImage).filter((product) => {
    if (product.categorySlug === "gift-combos") return false;
    if (!scope) return true;
    const tags = product.tags ?? [];
    if (scope === "christmas") return tags.includes("occasion-christmas");
    if (scope === "new-year") return tags.includes("occasion-new-year");
    return !isChristmasNewYearOnlyProduct(product);
  });
}

export function getOrangeCountyOccasionProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

function flowerCakeCombosWithSkuPrefix(prefix: string): Product[] {
  return products
    .filter((product) => product.categorySlug === "gift-combos" && product.sku?.startsWith(prefix))
    .filter(productHasListingImage)
    .sort((a, b) => (a.sku ?? "").localeCompare(b.sku ?? ""));
}

/** Flower and cake combinations. The original workbook SKUs stay listed with the low-price SKUs. */
export function loadFlowerCakeCombos(): Product[] {
  return flowerCakeCombosWithSkuPrefix("TFFC");
}

/** Low-price flower and cake combinations from the TFFC27 workbook. */
export function loadLowPriceFlowerCakeCombos(): Product[] {
  return flowerCakeCombosWithSkuPrefix("TFFC27");
}

export { isOrangeCountyOccasionProduct };

export const orangeCountyOccasionSection = {
  id: "orange-county-products",
  heading: "",
  intro:
    "Flowers, gourmet hampers, and cakes added recently. The price shown is the website price. Shipping for each flower, hamper, and cake is listed on the product.",
  match: isOrangeCountyOccasionProduct,
};
