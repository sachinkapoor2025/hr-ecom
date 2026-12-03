import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { flowersPageCopy } from "@/lib/content/gift-type-pages";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Flowers to USA",
  description:
    "Send flower arrangements to a United States address. Photos, names, and prices match the product pages. Shipping is confirmed in the cart.",
  path: "/flowers",
  keywords: "flowers to USA, send flowers to USA, flower arrangements USA, UsaRakhi",
});

export default function FlowersPage() {
  return <GiftTypeCatalog copy={flowersPageCopy} products={giftTypeProducts("orange-county-flowers")} />;
}
