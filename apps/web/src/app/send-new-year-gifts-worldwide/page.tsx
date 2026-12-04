import { GiftTypeCatalog, giftTypeMetadata } from "@/components/GiftTypeCatalog";
import { sendNewYearWorldwideCopy } from "@/lib/content/gift-type-pages";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = giftTypeMetadata({
  title: "Send New Year Gifts Worldwide",
  description:
    "Send New Year gifts to a United States address from anywhere in the world. The catalog price is the price on the card.",
  path: "/send-new-year-gifts-worldwide",
  keywords: "send New Year gifts worldwide, New Year gifts to USA, UsaRakhi",
});

export default function SendNewYearGiftsWorldwidePage() {
  return (
    <GiftTypeCatalog
      copy={sendNewYearWorldwideCopy}
      products={loadPicturedOrangeCountyOccasionProducts("new-year")}
    />
  );
}
