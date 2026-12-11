import type { Metadata } from "next";
import { SeasonalOccasionLanding } from "@/components/SeasonalOccasionLanding";
import { resolveImageUrl } from "@/lib/images";
import { valentinePageCopy } from "@/lib/content/occasion-page-copy";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { sheetArticle } from "@/lib/content/sheet-articles";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const products = loadPicturedOrangeCountyOccasionProducts("valentine");
  const ogImage = products[0]?.images?.[0] ? resolveImageUrl(products[0].images[0]) : undefined;
  return pageMetadata({
    title: sheetArticle("/valentines-day-gifts-to-usa").title,
    description: sheetArticle("/valentines-day-gifts-to-usa").description,
    absoluteTitle: true,
    path: "/valentines-day-gifts-to-usa",
    keywords:
      "Valentine's Day gifts to USA, Valentine flowers USA, Valentine cakes USA, Valentine hampers, send Valentine gifts to USA, UsaRakhi",
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function ValentinesDayPage() {
  return (
    <SeasonalOccasionLanding copy={valentinePageCopy} products={loadPicturedOrangeCountyOccasionProducts("valentine")} />
  );
}
