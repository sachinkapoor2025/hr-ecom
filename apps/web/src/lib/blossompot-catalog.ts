import { prepareStorefrontProducts, stripVendorPrivateFields, type Product } from "@hr-ecom/shared";
import catalog from "@/data/blossompot-products.json";
import { productHasListingImage } from "@/lib/product-listing";

type CatalogFile = { products: Product[] };

const products = prepareStorefrontProducts(
  ((catalog as unknown as CatalogFile).products ?? []).map(
    (product) => stripVendorPrivateFields(product) as Product
  )
);

export function loadBlossompotProducts(): Product[] {
  return products;
}

export function getBlossompotProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function blossompotProductsByCategory(categorySlug: string): Product[] {
  return products.filter(
    (product) => product.categorySlug === categorySlug && productHasListingImage(product)
  );
}

/** Flower and cake combinations copied from blossompot.com/flower-cake-combos-to-usa. */
export function loadFlowerCakeCombos(): Product[] {
  return products
    .filter(
      (product) =>
        product.categorySlug === "gift-combos" &&
        (product.sku?.startsWith("TFFC") || product.tags?.includes("flower-cake-combo"))
    )
    .filter(productHasListingImage)
    .sort((a, b) => (a.sku ?? "").localeCompare(b.sku ?? ""));
}
