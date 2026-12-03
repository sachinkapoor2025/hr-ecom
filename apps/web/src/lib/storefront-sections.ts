import type { Product } from "@hr-ecom/shared";
import { categoryHref } from "@/lib/category-urls";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { productHasListingImage } from "@/lib/product-listing";
import { loadProducts, loadProductsByCategory } from "@/lib/product-loader";
import { isBhaiDoojLandingGift, isDiwaliLandingGift } from "@/lib/seasonal-gifts";
import { homeCategoryOrder, RAKHI_CATEGORY_LABELS } from "@/lib/site";

export type StorefrontSection = {
  id: string;
  title: string;
  href: string;
  products: Product[];
};

function pictured(products: Product[]): Product[] {
  return products.filter((product) => product.published !== false && productHasListingImage(product));
}

/** Homepage, city, and country pages share this catalog so a type is never an empty section. */
export async function loadStorefrontSections(): Promise<StorefrontSection[]> {
  const [rakhiGroups, diwaliListed, bhaiListed] = await Promise.all([
    Promise.all(
      homeCategoryOrder.map(async (slug) => ({
        slug,
        products: await loadProductsByCategory(slug).catch(() => [] as Product[]),
      }))
    ),
    loadProducts({ category: "diwali" }).catch(() => [] as Product[]),
    loadProducts({ category: "bhai-dooj" }).catch(() => [] as Product[]),
  ]);
  const newGifts = loadPicturedOrangeCountyOccasionProducts("storefront");

  const sections: StorefrontSection[] = [
    {
      id: "home-flowers",
      title: "Flowers",
      href: "/christmas-gifts-to-usa",
      products: pictured(newGifts.filter((product) => product.categorySlug === "orange-county-flowers")),
    },
    {
      id: "home-hampers",
      title: "Gourmet hampers",
      href: "/christmas-gifts-to-usa",
      products: pictured(newGifts.filter((product) => product.categorySlug === "orange-county-hampers")),
    },
    {
      id: "home-cakes",
      title: "Cakes",
      href: "/valentines-day-gifts-to-usa",
      products: pictured(newGifts.filter((product) => product.categorySlug === "orange-county-cakes")),
    },
    {
      id: "home-diwali",
      title: "Diwali",
      href: "/diwali",
      products: pictured(diwaliListed.filter(isDiwaliLandingGift)),
    },
    {
      id: "home-bhai-dooj",
      title: "Bhai Dooj",
      href: "/bhai-dooj",
      products: pictured(bhaiListed.filter(isBhaiDoojLandingGift)),
    },
    ...rakhiGroups.map((group) => ({
      id: `home-${group.slug}`,
      title: RAKHI_CATEGORY_LABELS[group.slug],
      href: categoryHref(group.slug),
      products: pictured(group.products),
    })),
  ];

  return sections.filter((section) => section.products.length > 0);
}
