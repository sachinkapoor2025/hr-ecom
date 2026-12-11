import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { cakesPageCopy } from "@/lib/content/gift-type-pages";
import { sheetArticle } from "@/lib/content/sheet-articles";
import { sheetPage } from "@/lib/content/seo-sheet";

export const revalidate = 60;

export const metadata = giftTypeMetadata({
  title: sheetArticle("/cakes-to-usa").title,
  description: sheetArticle("/cakes-to-usa").description,
  keywords: sheetPage("/cakes-to-usa").keywords,
  path: "/cakes-to-usa",
});

export default function CakesPage() {
  return <GiftTypeCatalog copy={cakesPageCopy} products={giftTypeProducts("orange-county-cakes")} />;
}
