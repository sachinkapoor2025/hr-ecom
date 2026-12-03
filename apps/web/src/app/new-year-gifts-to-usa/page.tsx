import type { Metadata } from "next";
import { SeasonalOccasionLanding } from "@/components/SeasonalOccasionLanding";
import { resolveImageUrl } from "@/lib/images";
import { newYearPageCopy } from "@/lib/content/occasion-page-copy";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const products = loadPicturedOrangeCountyOccasionProducts("new-year");
  const ogImage = products[0]?.images?.[0] ? resolveImageUrl(products[0].images[0]) : undefined;
  return pageMetadata({
    title: "New Year Gifts to USA",
    description:
      "Send New Year flowers, cakes, hampers, chocolates, and dry fruits to the USA for January 1, 2027. Domestic delivery from UsaRakhi.",
    path: "/new-year-gifts-to-usa",
    keywords:
      "New Year gifts to USA, send New Year gifts to USA, New Year gift delivery in USA, New Year gifts online USA, New Year chocolates, New Year gift hampers, New Year gifts for family, New Year gifts for friends, New Year 2027, UsaRakhi",
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function NewYearPage() {
  return (
    <SeasonalOccasionLanding copy={newYearPageCopy} products={loadPicturedOrangeCountyOccasionProducts("new-year")} />
  );
}
