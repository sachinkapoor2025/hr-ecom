import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Cakes to USA",
  description: "Send cakes to a United States address. Photos, names, and prices match the product pages.",
  path: "/cakes",
  keywords: "cakes to USA, send cakes to USA, cheesecake USA delivery, UsaRakhi",
});

export default function CakesPage() {
  return (
    <GiftTypeCatalog
      title="Cakes to USA"
      breadcrumb="Cakes"
      intro="Cakes from the current catalog. Cake delivery is chosen at checkout and charged separately."
      products={giftTypeProducts("orange-county-cakes")}
    />
  );
}
