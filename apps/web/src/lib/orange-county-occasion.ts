import {
  isOrangeCountyOccasionProduct,
  prepareStorefrontProducts,
  stripVendorPrivateFields,
  type Product,
} from "@hr-ecom/shared";
import catalog from "@/data/orange-county-occasion-products.json";

type CatalogFile = { products: Product[] };

const products = prepareStorefrontProducts(
  ((catalog as unknown as CatalogFile).products ?? []).map(
    (product) => stripVendorPrivateFields(product) as Product
  )
);

export function loadOrangeCountyOccasionProducts(): Product[] {
  return products;
}

export function getOrangeCountyOccasionProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export { isOrangeCountyOccasionProduct };

export const orangeCountyOccasionSection = {
  id: "orange-county-products",
  heading: "Orange County products",
  intro:
    "Flowers, gourmet hampers, and cakes from Orange County. The price shown is the website price. Shipping for each flower, hamper, and cake is listed on the product.",
  match: isOrangeCountyOccasionProduct,
};
