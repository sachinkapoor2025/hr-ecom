import { GiftTypeCatalog, giftTypeMetadata, giftTypeProducts } from "@/components/GiftTypeCatalog";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Hampers to USA",
  description:
    "Send gourmet hampers to a United States address. Photos, names, and prices match the product pages.",
  path: "/hampers",
  keywords: "hampers to USA, gift hampers USA, gourmet hampers USA, UsaRakhi",
});

export default function HampersPage() {
  return (
    <GiftTypeCatalog
      title="Hampers to USA"
      breadcrumb="Hampers"
      intro="Gourmet hampers from the current catalog. Open a product to see what is packed and the website price."
      products={giftTypeProducts("orange-county-hampers")}
    />
  );
}
