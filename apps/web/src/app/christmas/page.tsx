import type { Metadata } from "next";
import { SeasonalOccasionLanding } from "@/components/SeasonalOccasionLanding";
import { resolveImageUrl } from "@/lib/images";
import { christmasPageCopy } from "@/lib/content/occasion-page-copy";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const products = loadPicturedOrangeCountyOccasionProducts();
  const ogImage = products[0]?.images?.[0] ? resolveImageUrl(products[0].images[0]) : undefined;
  return pageMetadata({
    title: "Christmas Gifts to USA - Chocolates & Gift Hampers",
    description:
      "Send Christmas gifts to USA from India or anywhere in the world. Explore chocolates, dry fruits, sweets, and gift hampers with UsaRakhi.",
    path: "/christmas",
    keywords:
      "Christmas gifts to USA, send Christmas gifts to USA, Christmas gift delivery in USA, Christmas gifts online USA, send Christmas gifts from India to USA, Christmas chocolates, Christmas gift hampers, Christmas gifts for family, Christmas gifts for friends, UsaRakhi",
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function ChristmasPage() {
  return (
    <SeasonalOccasionLanding copy={christmasPageCopy} products={loadPicturedOrangeCountyOccasionProducts()} />
  );
}
