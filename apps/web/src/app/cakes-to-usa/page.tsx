import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { cakesPageCopy } from "@/lib/content/gift-type-pages";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Send Cake to USA from India | Cake Delivery USA | UsaRakhi",
  description:
    "Send cake to the USA online: cheesecakes, red velvet, carrot, tiramisu and brownie cake. Choose next-business-day, second-business-day, or Saturday delivery on the product page.",
  path: "/cakes-to-usa",
  keywords: "send cake to USA, cake delivery USA, cakes to USA from India",
});

export default function CakesPage() {
  return <GiftTypeCatalog copy={cakesPageCopy} products={giftTypeProducts("orange-county-cakes")} />;
}
