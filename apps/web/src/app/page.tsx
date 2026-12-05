import type { Metadata } from "next";
import { FestivalBannerCarousel } from "@/components/FestivalBannerCarousel";
import { GiftsToUsaSection } from "@/components/GiftsToUsaSection";
import { GoogleReviews } from "@/components/GoogleReviews";
import { getGoogleReviews } from "@/lib/google-reviews";
import { HomeProductTypeSection } from "@/components/HomeProductTypeSection";
import { FlashSaleSection } from "@/components/FlashSaleSection";
import { HomeGiftArticle } from "@/components/HomeGiftArticle";
import { JsonLd } from "@/components/JsonLd";
import { homeCategoryOrder } from "@/lib/site";
import { homePageArticle } from "@/lib/content/document-pages";
import {
  getCatalogProduct,
  getCatalogProductsByCategory,
  mergeProductsPreferExisting,
} from "@/lib/catalog-fallback";
import { applyLiveProductNames, loadProducts } from "@/lib/product-loader";
import { resolveImageUrl } from "@/lib/images";
import { blossompotProductsByCategory } from "@/lib/blossompot-catalog";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { loadStorefrontSections } from "@/lib/storefront-sections";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { FLASH_COMBO_SALE_SLUG, isFlashComboSaleActive, isRakhiPrimaryProduct, type Product } from "@hr-ecom/shared";

export const metadata: Metadata = pageMetadata({
  title: "Send Gifts to USA from India | Online Gift Delivery USA | UsaRakhi",
  description:
    "Send gifts to the USA from India or anywhere: flowers, cakes, gourmet hampers, Christmas and New Year gifts. Packed in the USA and shipped as domestic parcels. Pay in USD or INR.",
  path: "/",
  absoluteTitle: true,
  keywords: "send gifts to USA from India, online gift delivery USA, flowers, cakes, gourmet hampers",
});

/** Homepage product headings. Location pages keep the shorter catalog names. */
function homeSectionTitle(title: string): string {
  if (title === "Gourmet hampers") return "Hampers to USA";
  return title.endsWith(" to USA") ? title : `${title} to USA`;
}

/** Same as PDP: always render from live product API so listing prices cannot drift. */
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  let products: Product[] = [];

  try {
    products = await loadProducts();
  } catch {
    products = [];
  }

  for (const slug of homeCategoryOrder) {
    products = mergeProductsPreferExisting(products, getCatalogProductsByCategory(slug));
  }

  const sections = await loadStorefrontSections();

  const newGifts = await applyLiveProductNames(loadPicturedOrangeCountyOccasionProducts("storefront"));
  const giftFor = (categorySlug: string) => newGifts.find((product) => product.categorySlug === categorySlug);
  const christmasGift = giftFor("orange-county-hampers");
  const newYearGift = giftFor("orange-county-cakes");
  const valentineGift = giftFor("orange-county-flowers");
  const imageOf = (product: Product | undefined) =>
    product?.images?.[0] ? resolveImageUrl(product.images[0]) : undefined;

  const googleReviews = await getGoogleReviews();
  const flashCandidate = isFlashComboSaleActive()
    ? products.find((p) => p.slug === FLASH_COMBO_SALE_SLUG && p.published !== false) ??
      getCatalogProduct(FLASH_COMBO_SALE_SLUG) ??
      null
    : null;
  const flashCombo = flashCandidate && !isRakhiPrimaryProduct(flashCandidate) ? flashCandidate : null;
  const giftSectionTitles: Record<string, string> = {
    "home-flowers": "Flower to USA",
    "home-cakes": "Cakes to USA",
    "home-hampers": "Hamper to USA",
  };
  const giftSections = ["home-flowers", "home-cakes", "home-hampers"]
    .map((id) => sections.find((section) => section.id === id))
    .filter((section): section is (typeof sections)[number] => Boolean(section));
  const homeSections = sections
    .filter(
      (section) =>
        section.id !== "home-diwali" &&
        section.id !== "home-bhai-dooj" &&
        section.id !== "home-flowers" &&
        section.id !== "home-hampers" &&
        section.id !== "home-cakes"
    )
    .map((section) => ({
      ...section,
      products: section.products.filter((product) => !isRakhiPrimaryProduct(product)),
    }))
    .filter((section) => section.products.length > 0);

  return (
    <div>
      <JsonLd data={[faqJsonLd(homePageArticle.faqs)]} />
      <FestivalBannerCarousel
        banners={[
          {
            id: "christmas",
            href: "/christmas-gifts-to-usa",
            imageSrc: "/banners/banner-christmas-celebrate.jpg",
            imageAlt: "Celebrate Christmas with Thoughtful Gifts. Spread joy, love, and festive cheer.",
            width: 1024,
            height: 341,
          },
          {
            id: "new-year",
            href: "/new-year-gifts-to-usa",
            imageSrc: "/banners/banner-new-year-gifts.jpg",
            imageAlt: "Happy New Year. Start the New Year with thoughtful gifts for your loved ones.",
            width: 1024,
            height: 341,
          },
          {
            id: "valentines",
            href: "/valentines-day-gifts-to-usa",
            imageSrc: "/banners/banner-valentines-special.jpg",
            imageAlt: "Valentine's Day Special Gifts. Express your love with thoughtful gifts.",
            width: 1024,
            height: 341,
          },
        ]}
      />
      <GiftsToUsaSection
        cards={[
          {
            href: "/christmas-gifts-to-usa",
            title: "Christmas",
            imageSrc: imageOf(christmasGift),
            imageAlt: christmasGift?.name ?? "Christmas",
            productName: christmasGift?.name,
          },
          {
            href: "/new-year-gifts-to-usa",
            title: "New Year",
            imageSrc: imageOf(newYearGift),
            imageAlt: newYearGift?.name ?? "New Year",
            productName: newYearGift?.name,
          },
          {
            href: "/valentines-day-gifts-to-usa",
            title: "Valentine's",
            imageSrc: imageOf(valentineGift),
            imageAlt: valentineGift?.name ?? "Valentine's",
            productName: valentineGift?.name,
          },
        ]}
      />
      {giftSections.map((section) => (
        <HomeProductTypeSection
          key={section.id}
          id={section.id}
          title={giftSectionTitles[section.id] ?? section.title}
          href={section.href}
          products={section.products}
        />
      ))}
      <HomeProductTypeSection
        id="home-combos"
        title="Combo Products"
        href="/combos"
        products={blossompotProductsByCategory("gift-combos")}
        showViewAll
      />
      {homeSections.map((section) => (
        <HomeProductTypeSection
          key={section.id}
          id={section.id}
          title={homeSectionTitle(section.title)}
          href={section.href}
          products={section.products}
        />
      ))}

      <FlashSaleSection product={flashCombo} />
      <GoogleReviews data={googleReviews} />

      {products.length === 0 && (
        <p className="text-center text-slate-500 py-12">
          Products could not be loaded. Confirm Amplify env var{" "}
          <code className="bg-slate-100 px-1 rounded">NEXT_PUBLIC_API_URL</code> is set and redeploy.
        </p>
      )}

      <HomeGiftArticle />
    </div>
  );
}
