import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { flowersPageCopy } from "@/lib/content/gift-type-pages";
import { sheetArticle } from "@/lib/content/sheet-articles";
import { sheetPage } from "@/lib/content/seo-sheet";
import { applyLiveProductNames } from "@/lib/product-loader";

export const revalidate = 60;

export const metadata = giftTypeMetadata({
  title: sheetArticle("/flower-to-usa").title,
  description: sheetArticle("/flower-to-usa").description,
  keywords: sheetPage("/flower-to-usa").keywords,
  path: "/flower-to-usa",
});

export default async function FlowersPage() {
  return (
    <GiftTypeCatalog
      copy={flowersPageCopy}
      products={await applyLiveProductNames(giftTypeProducts("orange-county-flowers"))}
    />
  );
}
