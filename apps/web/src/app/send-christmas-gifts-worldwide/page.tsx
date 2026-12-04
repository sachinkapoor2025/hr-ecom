import { GiftTypeCatalog, giftTypeMetadata } from "@/components/GiftTypeCatalog";
import { sendChristmasWorldwideCopy } from "@/lib/content/gift-type-pages";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Send Christmas Gifts Worldwide",
  description:
    "Order Christmas gifts for a United States address from anywhere in the world. Photos, names, and prices match the catalog.",
  path: "/send-christmas-gifts-worldwide",
  keywords: "send Christmas gifts worldwide, Christmas gifts to USA, UsaRakhi",
});

export default function SendChristmasGiftsWorldwidePage() {
  return (
    <GiftTypeCatalog
      copy={sendChristmasWorldwideCopy}
      products={loadPicturedOrangeCountyOccasionProducts("christmas")}
    />
  );
}
