import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { hampersPageCopy } from "@/lib/content/gift-type-pages";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Hampers to USA",
  description:
    "Send gourmet hampers to a United States address. Open a hamper to see what is packed. Shipping is confirmed in the cart.",
  path: "/hampers",
  keywords: "hampers to USA, gift hampers USA, gourmet hampers USA, UsaRakhi",
});

export default function HampersPage() {
  return <GiftTypeCatalog copy={hampersPageCopy} products={giftTypeProducts("orange-county-hampers")} />;
}
