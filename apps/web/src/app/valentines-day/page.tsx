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
    title: "Valentine's Day Gifts to USA | Chocolate Delivery",
    description:
      "Send Valentine's Day chocolates to the USA. Shop in-stock chocolate boxes with domestic delivery from UsaRakhi.",
    path: "/valentines-day",
    keywords:
      "Valentine's Day gifts to USA, send Valentine chocolates to USA, Valentine gift delivery USA, chocolate gifts USA, UsaRakhi",
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function ValentinesDayPage() {
  return (
    <SeasonalOccasionLanding copy={valentinePageCopy} products={loadPicturedOrangeCountyOccasionProducts()} />
  );
}
