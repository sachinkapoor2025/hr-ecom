import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { hampersPageCopy } from "@/lib/content/gift-type-pages";
import { sheetArticle } from "@/lib/content/sheet-articles";
import { sheetPage } from "@/lib/content/seo-sheet";

export const revalidate = 60;

export const metadata = giftTypeMetadata({
  title: sheetArticle("/hampers-to-usa").title,
  description: sheetArticle("/hampers-to-usa").description,
  keywords: sheetPage("/hampers-to-usa").keywords,
  path: "/hampers-to-usa",
});

export default function HampersPage() {
  return <GiftTypeCatalog copy={hampersPageCopy} products={giftTypeProducts("orange-county-hampers")} />;
}
