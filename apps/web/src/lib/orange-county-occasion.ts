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

/** Recently uploaded occasion gifts that have a photo. Blank cards stay off the page. */
export function loadPicturedOrangeCountyOccasionProducts(): Product[] {
  return products.filter(productHasListingImage);
}

export function getOrangeCountyOccasionProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export { isOrangeCountyOccasionProduct };

export const orangeCountyOccasionSection = {
  id: "orange-county-products",
  heading: "New gifts",
  intro:
    "Flowers, gourmet hampers, and cakes added recently. The price shown is the website price. Shipping for each flower, hamper, and cake is listed on the product.",
  match: isOrangeCountyOccasionProduct,
};
