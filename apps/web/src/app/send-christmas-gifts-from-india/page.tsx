import { GiftTypeCatalog, giftTypeMetadata } from "@/components/GiftTypeCatalog";
import { sendChristmasFromIndiaCopy } from "@/lib/content/gift-type-pages";
import { sheetPage } from "@/lib/content/seo-sheet";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";

export const revalidate = 60;

export const metadata = giftTypeMetadata({
  ...sheetPage("/send-christmas-gifts-from-india"),
  path: "/send-christmas-gifts-from-india",
});

export default function SendChristmasGiftsFromIndiaPage() {
  return (
    <GiftTypeCatalog
      copy={sendChristmasFromIndiaCopy}
      products={loadPicturedOrangeCountyOccasionProducts("christmas")}
    />
  );
}
