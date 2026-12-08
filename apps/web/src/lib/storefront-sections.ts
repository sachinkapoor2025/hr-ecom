import type { Product } from "@hr-ecom/shared";
import { shopCategoryHref } from "@/lib/category-urls";
import { blossompotProductsByCategory } from "@/lib/blossompot-catalog";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { productHasListingImage } from "@/lib/product-listing";
import { applyLiveProductNames, loadProducts, loadProductsByCategory } from "@/lib/product-loader";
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
  const newGifts = await applyLiveProductNames(loadPicturedOrangeCountyOccasionProducts("storefront"));
  const withBlossompot = (categorySlug: string) => {
    const bySlug = new Map<string, Product>();
    for (const product of newGifts.filter((item) => item.categorySlug === categorySlug)) {
      bySlug.set(product.slug, product);
    }
    for (const product of blossompotProductsByCategory(categorySlug)) {
      if (!bySlug.has(product.slug)) bySlug.set(product.slug, product);
    }
    return [...bySlug.values()];
  };

  const sections: StorefrontSection[] = [
    {
      id: "home-flowers",
      title: "Flowers",
      href: "/flower-to-usa",
      products: pictured(withBlossompot("orange-county-flowers")),
    },
    {
      id: "home-hampers",
      title: "Gourmet hampers",
      href: "/hampers-to-usa",
      products: pictured(withBlossompot("orange-county-hampers")),
    },
    {
      id: "home-cakes",
      title: "Cakes",
      href: "/cakes-to-usa",
      products: pictured(withBlossompot("orange-county-cakes")),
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
      href: shopCategoryHref(group.slug),
      products: pictured(group.products),
    })),
  ];

  return sections.filter((section) => section.products.length > 0);
}
