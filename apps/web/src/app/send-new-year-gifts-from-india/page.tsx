import { GiftTypeCatalog, giftTypeMetadata } from "@/components/GiftTypeCatalog";
import { sendNewYearFromIndiaCopy } from "@/lib/content/gift-type-pages";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Send New Year Gifts from India",
  description:
    "Send New Year flowers, cakes, and hampers from India to a United States address. Shipping is confirmed at checkout.",
  path: "/send-new-year-gifts-from-india",
  keywords: "send New Year gifts from India, New Year gifts to USA, UsaRakhi",
});

export default function SendNewYearGiftsFromIndiaPage() {
  return (
    <GiftTypeCatalog
      copy={sendNewYearFromIndiaCopy}
      products={loadPicturedOrangeCountyOccasionProducts("new-year")}
    />
  );
}
