import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { flowersPageCopy } from "@/lib/content/gift-type-pages";
import { applyLiveProductNames } from "@/lib/product-loader";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Send Flowers to USA from India | Flower Delivery USA | UsaRakhi",
  description:
    "Send flowers to the USA from India or anywhere. Bouquets and Christmas arrangements packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
  path: "/flower-to-usa",
  keywords: "send flowers to USA, flower delivery USA, flowers to USA from India",
});

export default async function FlowersPage() {
  return (
    <GiftTypeCatalog
      copy={flowersPageCopy}
      products={await applyLiveProductNames(giftTypeProducts("orange-county-flowers"))}
    />
  );
}
