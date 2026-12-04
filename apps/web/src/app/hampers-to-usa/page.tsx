import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { hampersPageCopy } from "@/lib/content/gift-type-pages";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Send Gift Hampers to USA | Gourmet & Chocolate Hampers | UsaRakhi",
  description:
    "Send gourmet hampers, chocolate boxes and Christmas hampers to the USA. Packed in the USA and delivered as domestic parcels in about 5 business days.",
  path: "/hampers-to-usa",
  keywords: "send gift hampers to USA, gourmet hampers, chocolate hampers, Christmas hampers",
});

export default function HampersPage() {
  return <GiftTypeCatalog copy={hampersPageCopy} products={giftTypeProducts("orange-county-hampers")} />;
}
