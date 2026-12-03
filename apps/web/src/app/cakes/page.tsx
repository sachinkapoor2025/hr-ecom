import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";
import { cakesPageCopy } from "@/lib/content/gift-type-pages";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Cakes to USA",
  description:
    "Send cakes to a United States address. Choose Next Day, 2nd Day, or Saturday Next Day delivery at checkout.",
  path: "/cakes",
  keywords: "cakes to USA, send cakes to USA, cheesecake USA delivery, UsaRakhi",
});

export default function CakesPage() {
  return <GiftTypeCatalog copy={cakesPageCopy} products={giftTypeProducts("orange-county-cakes")} />;
}
