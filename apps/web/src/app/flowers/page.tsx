import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Flowers to USA",
  description:
    "Send flower arrangements to a United States address. Photos, names, and prices match the product pages.",
  path: "/flowers",
  keywords: "flowers to USA, send flowers to USA, flower arrangements USA, UsaRakhi",
});

export default function FlowersPage() {
  return (
    <GiftTypeCatalog
      title="Flowers to USA"
      breadcrumb="Flowers"
      intro="Flower arrangements from the current catalog. The photo, name, and price on each card match the product page."
      products={giftTypeProducts("orange-county-flowers")}
    />
  );
}
