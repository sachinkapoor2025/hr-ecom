import { GiftTypeCatalog, giftTypeMetadata } from "@/components/GiftTypeCatalog";
import { sendChristmasFromIndiaCopy } from "@/lib/content/gift-type-pages";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Send Christmas Gifts from India",
  description:
    "Send Christmas flowers, cakes, and hampers from India to a United States address. Pay in INR or USD. The gift ships inside the USA.",
  path: "/send-christmas-gifts-from-india",
  keywords: "send Christmas gifts from India, Christmas gifts to USA, UsaRakhi",
});

export default function SendChristmasGiftsFromIndiaPage() {
  return (
    <GiftTypeCatalog
      copy={sendChristmasFromIndiaCopy}
      products={loadPicturedOrangeCountyOccasionProducts("christmas")}
    />
  );
}
