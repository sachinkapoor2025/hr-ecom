import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { hampersPageCopy } from "@/lib/content/gift-type-pages";
import { sheetPage } from "@/lib/content/seo-sheet";

export const revalidate = 60;

export const metadata = giftTypeMetadata({
  ...sheetPage("/hampers-to-usa"),
  path: "/hampers-to-usa",
});

export default function HampersPage() {
  return <GiftTypeCatalog copy={hampersPageCopy} products={giftTypeProducts("orange-county-hampers")} />;
}
