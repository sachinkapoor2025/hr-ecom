import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { cakesPageCopy } from "@/lib/content/gift-type-pages";
import { sheetPage } from "@/lib/content/seo-sheet";

export const revalidate = 60;

export const metadata = giftTypeMetadata({
  ...sheetPage("/cakes-to-usa"),
  path: "/cakes-to-usa",
});

export default function CakesPage() {
  return <GiftTypeCatalog copy={cakesPageCopy} products={giftTypeProducts("orange-county-cakes")} />;
}
