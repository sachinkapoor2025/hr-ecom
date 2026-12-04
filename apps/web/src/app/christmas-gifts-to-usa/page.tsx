import type { Metadata } from "next";
import { SeasonalOccasionLanding } from "@/components/SeasonalOccasionLanding";
import { resolveImageUrl } from "@/lib/images";
import { christmasPageCopy } from "@/lib/content/occasion-page-copy";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const products = loadPicturedOrangeCountyOccasionProducts("christmas");
  const ogImage = products[0]?.images?.[0] ? resolveImageUrl(products[0].images[0]) : undefined;
  return pageMetadata({
    title: "Christmas Gifts to USA from India | Send Christmas Gifts | UsaRakhi",
    description:
      "Send Christmas gifts to the USA from India or anywhere: Christmas flowers, holiday hampers and festive treats. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
    path: "/christmas-gifts-to-usa",
    absoluteTitle: true,
    keywords: "Christmas gifts to USA from India, send Christmas gifts, Christmas flowers, holiday hampers",
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function ChristmasPage() {
  return (
    <SeasonalOccasionLanding copy={christmasPageCopy} products={loadPicturedOrangeCountyOccasionProducts("christmas")} />
  );
}
