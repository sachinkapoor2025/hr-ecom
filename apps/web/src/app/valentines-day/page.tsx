import type { Metadata } from "next";
import { SeasonalOccasionLanding } from "@/components/SeasonalOccasionLanding";
import { resolveImageUrl } from "@/lib/images";
import { valentinePageCopy } from "@/lib/content/occasion-page-copy";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const products = loadPicturedOrangeCountyOccasionProducts();
  const ogImage = products[0]?.images?.[0] ? resolveImageUrl(products[0].images[0]) : undefined;
  return pageMetadata({
    title: "Valentine's Day Gifts to USA | Flowers, Cakes, and Hampers",
    description:
      "Send Valentine's Day flowers, bouquets, cakes, and gift hampers to the USA. Chocolate treats are in the hamper section. Domestic delivery from UsaRakhi.",
    path: "/valentines-day",
    keywords:
      "Valentine's Day gifts to USA, Valentine flowers USA, Valentine cakes USA, Valentine hampers, send Valentine gifts to USA, UsaRakhi",
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function ValentinesDayPage() {
  return (
    <SeasonalOccasionLanding copy={valentinePageCopy} products={loadPicturedOrangeCountyOccasionProducts()} />
  );
}
