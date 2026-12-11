import type { Metadata } from "next";
import { SeasonalOccasionLanding } from "@/components/SeasonalOccasionLanding";
import { resolveImageUrl } from "@/lib/images";
import { newYearPageCopy } from "@/lib/content/occasion-page-copy";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { sheetArticle } from "@/lib/content/sheet-articles";
import { sheetPage } from "@/lib/content/seo-sheet";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const products = loadPicturedOrangeCountyOccasionProducts("new-year");
  const ogImage = products[0]?.images?.[0] ? resolveImageUrl(products[0].images[0]) : undefined;
  return pageMetadata({
    title: sheetArticle("/new-year-gifts-to-usa").title,
    description: sheetArticle("/new-year-gifts-to-usa").description,
    keywords: sheetPage("/new-year-gifts-to-usa").keywords,
    path: "/new-year-gifts-to-usa",
    absoluteTitle: true,
    ...(ogImage ? { ogImage } : {}),
  });
}

export default async function NewYearPage() {
  return (
    <SeasonalOccasionLanding copy={newYearPageCopy} products={loadPicturedOrangeCountyOccasionProducts("new-year")} />
  );
}
