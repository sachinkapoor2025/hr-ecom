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
    title: "New Year Gifts to USA from India | Send New Year Gifts | UsaRakhi",
    description:
      "Send New Year gifts to the USA from India or anywhere: cakes, gourmet hampers and bright bouquets. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    path: "/new-year-gifts-to-usa",
    absoluteTitle: true,
    keywords: "New Year gifts to USA from India, send New Year gifts, New Year cakes, gourmet hampers",
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function NewYearPage() {
  return (
    <SeasonalOccasionLanding copy={newYearPageCopy} products={loadPicturedOrangeCountyOccasionProducts("new-year")} />
  );
}
