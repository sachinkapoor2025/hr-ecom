import type { Metadata } from "next";
import Link from "next/link";
import { categoryHref } from "@/lib/category-urls";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";
import { FestivalBannerCarousel } from "@/components/FestivalBannerCarousel";
import { GiftsToUsaSection } from "@/components/GiftsToUsaSection";
import { CountryProductRow } from "@/components/CountryProductRow";
import { RecentlyViewedSection } from "@/components/RecentlyViewedSection";
import { CategoryShopIcons } from "@/components/CategoryShopIcons";
import { GoogleReviews } from "@/components/GoogleReviews";
import { getGoogleReviews } from "@/lib/google-reviews";
import { HomeProductTypeSection } from "@/components/HomeProductTypeSection";
import { FastSellingSection } from "@/components/FastSellingSection";
import { FlashSaleSection } from "@/components/FlashSaleSection";
import { HomeSeoSection } from "@/components/HomeSeoSection";
import { TrustStrip } from "@/components/TrustStrip";
import { IndiaBuyerBanner } from "@/components/IndiaBuyerBanner";
import { WhyTrustUsSection } from "@/components/WhyTrustUsSection";
import { JsonLd } from "@/components/JsonLd";
import { site, homeCategoryOrder, RAKHI_CATEGORY_LABELS } from "@/lib/site";
import { homeSeoContent } from "@/lib/content/home-seo";
import {
  getCatalogProduct,
  getCatalogProductsByCategory,
  mergeProductsPreferExisting,
} from "@/lib/catalog-fallback";
import { loadProducts } from "@/lib/product-loader";
import { resolveImageUrl } from "@/lib/images";
import {
  categorySlugsForCountry,
  pickFallbackByCategory,
  pickOneProductPerCategory,
} from "@/lib/home-merchandising";
import {
  isBhaiDoojLandingGift,
  isChristmasGift,
  isDiwaliLandingGift,
  isNewYearChocolateGift,
  isNewYearPantryGift,
  isValentineGift,
} from "@/lib/seasonal-gifts";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { productHasListingImage } from "@/lib/product-listing";
import { faqJsonLd, howToSendRakhiJsonLd, pageMetadata } from "@/lib/seo";
import { FLASH_COMBO_SALE_SLUG, isFlashComboSaleActive, type Product } from "@hr-ecom/shared";

export const metadata: Metadata = pageMetadata({
  title: "Send Rakhi to USA Online | Rakhi Delivery USA | UsaRakhi",
  description:
    "Send Christmas, New Year, Valentine's, and Rakhi gifts to the USA. Shop gifts from the UK and Canada, plus designer rakhis, with domestic delivery.",
  path: "/",
  absoluteTitle: true,
  keywords:
    "send rakhi to usa, rakhi delivery usa, buy rakhi online usa, send rakhi to usa from india, rakhi store usa, rakhi gifts to usa, single rakhi, bhaiya bhabhi rakhi, rakhi combos, rakhi hampers, kids rakhi, lumba rakhi",
});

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

  const rakhiCategorySlugs = new Set<string>(homeCategoryOrder);
  const rakhiProducts = products.filter(
    (product) =>
      product.published !== false &&
      productHasListingImage(product) &&
      rakhiCategorySlugs.has(product.categorySlug)
  );
  const [diwaliListed, bhaiDoojListed] = await Promise.all([
    loadProducts({ category: "diwali" }).catch(() => [] as Product[]),
    loadProducts({ category: "bhai-dooj" }).catch(() => [] as Product[]),
  ]);
  const diwaliProducts = diwaliListed.filter(
    (product) => product.published !== false && productHasListingImage(product) && isDiwaliLandingGift(product)
  );
  const bhaiDoojProducts = bhaiDoojListed.filter(
    (product) => product.published !== false && productHasListingImage(product) && isBhaiDoojLandingGift(product)
  );
  const newGifts = loadPicturedOrangeCountyOccasionProducts();
  const flowerProducts = newGifts.filter((product) => product.categorySlug === "orange-county-flowers");
  const hamperProducts = newGifts.filter((product) => product.categorySlug === "orange-county-hampers");
  const cakeProducts = newGifts.filter((product) => product.categorySlug === "orange-county-cakes");

  const published = products.filter((product) => product.published !== false);
  const featuredGift = (match: (product: Product) => boolean, skip: Set<string>) =>
    published.find(
      (product) => match(product) && !skip.has(product.slug) && (product.inventory ?? 0) > 0 && product.images?.[0]
    ) ??
    published.find((product) => match(product) && !skip.has(product.slug) && product.images?.[0]);
  const featuredSlugs = new Set<string>();
  const christmasProduct = featuredGift(isChristmasGift, featuredSlugs);
  if (christmasProduct) featuredSlugs.add(christmasProduct.slug);
  const newYearProduct = featuredGift(
    (product) => isNewYearChocolateGift(product) || isNewYearPantryGift(product),
    featuredSlugs
  );
  if (newYearProduct) featuredSlugs.add(newYearProduct.slug);
  const valentineProduct = featuredGift(isValentineGift, featuredSlugs);
  const imageOf = (product: Product | undefined) =>
    product?.images?.[0] ? resolveImageUrl(product.images[0]) : undefined;

  const usedCountryProducts = new Set<string>();
  const ukProducts = pickOneProductPerCategory(published, categorySlugsForCountry("uk"), usedCountryProducts);
  const canadaProducts = pickOneProductPerCategory(
    published,
    categorySlugsForCountry("canada"),
    usedCountryProducts
  );
  const recentlyViewedFallback = pickFallbackByCategory(published, new Set(usedCountryProducts));

  const googleReviews = await getGoogleReviews();
  const flashCombo = isFlashComboSaleActive()
    ? products.find((p) => p.slug === FLASH_COMBO_SALE_SLUG && p.published !== false) ??
      getCatalogProduct(FLASH_COMBO_SALE_SLUG) ??
      null
    : null;

  return (
    <div>
      <JsonLd
        data={[faqJsonLd(homeSeoContent.faqs), howToSendRakhiJsonLd()].filter(
          (item): item is NonNullable<typeof item> => item != null
        )}
      />
      <FestivalBannerCarousel
        banners={[
          {
            id: "christmas",
            href: "/christmas",
            imageSrc: "/banners/banner-christmas-gifts-2.jpg",
            imageAlt: "Spread Joy with Christmas Gifts. Send love and festive surprises to your loved ones.",
            width: 1024,
            height: 341,
          },
          {
            id: "new-year",
            href: "/new-year",
            imageSrc: "/banners/banner-new-year-gifts.jpg",
            imageAlt: "Happy New Year. Start the New Year with thoughtful gifts for your loved ones.",
            width: 1024,
            height: 341,
          },
          {
            id: "valentines",
            href: "/valentines-day",
            imageSrc: "/banners/banner-valentines-gifts-2.jpg",
            imageAlt: "Celebrate Valentine's Week. All Valentine's Days in one place.",
            width: 1024,
            height: 341,
          },
        ]}
      />
      <GiftsToUsaSection
        cards={[
          {
            href: "/christmas",
            title: "Christmas",
            imageSrc: imageOf(christmasProduct),
            imageAlt: christmasProduct?.name ?? "Christmas gifts",
          },
          {
            href: "/new-year",
            title: "New Year",
            imageSrc: imageOf(newYearProduct),
            imageAlt: newYearProduct?.name ?? "New Year gifts",
          },
          {
            href: "/valentines-day",
            title: "Valentine's",
            imageSrc: imageOf(valentineProduct),
            imageAlt: valentineProduct?.name ?? "Valentine's Day gifts",
          },
        ]}
      />
      <HomeProductTypeSection id="home-flowers" title="Flowers" href="/christmas" products={flowerProducts} />
      <HomeProductTypeSection id="home-hampers" title="Gourmet hampers" href="/christmas" products={hamperProducts} />
      <HomeProductTypeSection id="home-cakes" title="Cakes" href="/valentines-day" products={cakeProducts} />
      <HomeProductTypeSection id="home-diwali" title="Diwali" href="/diwali" products={diwaliProducts} />
      <HomeProductTypeSection id="home-bhai-dooj" title="Bhai Dooj" href="/bhai-dooj" products={bhaiDoojProducts} />
      {homeCategoryOrder.map((slug) => (
        <HomeProductTypeSection
          key={slug}
          id={`home-${slug}`}
          title={RAKHI_CATEGORY_LABELS[slug]}
          href={categoryHref(slug)}
          products={rakhiProducts.filter(
            (product) =>
              product.categorySlug === slug || product.additionalCategorySlugs?.includes(slug)
          )}
        />
      ))}
      <CountryProductRow id="gifts-from-uk" heading="Gifts from UK" href="/gifts-from-uk" products={ukProducts} />
      <CountryProductRow
        id="gifts-from-canada"
        heading="Gifts from Canada"
        href="/gifts-from-canada"
        products={canadaProducts}
        tone="white"
      />
      <RecentlyViewedSection fallback={recentlyViewedFallback} />

      <CategoryShopIcons />
      <FlashSaleSection product={flashCombo} />
      <TrustStrip />
      <IndiaBuyerBanner />
      <FastSellingSection products={rakhiProducts} />

      {products.length === 0 && (
        <p className="text-center text-slate-500 py-12">
          Products could not be loaded. Confirm Amplify env var{" "}
          <code className="bg-slate-100 px-1 rounded">NEXT_PUBLIC_API_URL</code> is set and redeploy.
        </p>
      )}

      <section className="max-w-4xl mx-auto px-4 py-10 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-primary mb-4">
          Send Rakhi to USA — Free Shipping | Premium Online Rakhi Delivery
        </h1>
        <p className="text-slate-600 leading-relaxed mb-4">
          {applyInlineLinks(
            `${site.name} helps sisters in India, the UK, Canada, Australia, and worldwide send rakhi to USA with reliable rakhi delivery USA across all 50 states. Shop designer rakhis — Single Rakhi, Bhaiya-Bhabhi Rakhi, Rakhi Combos, a rakhi gift hamper, Kids Rakhi, and Lumba Rakhi — delivered in 5 business days with free shipping and roli chawal on most orders.`,
            [
              { phrase: "Single Rakhi", href: categoryHref("single-rakhi") },
              { phrase: "rakhi gift hamper", href: categoryHref("rakhi-hampers") },
              { phrase: "Kids Rakhi", href: categoryHref("kids-rakhi") },
            ],
            createInlineLinkBudget(3)
          )}
        </p>
        <div className="flex flex-wrap justify-center gap-3 text-sm">
          <Link href="/raksha-bandhan" className="text-nav font-semibold hover:underline">
            Raksha Bandhan 2026 →
          </Link>
          <Link href="/send-rakhi-from-india" className="text-nav font-semibold hover:underline">
            Order from India (INR/UPI) →
          </Link>
          <Link href="/blog/send-rakhi-to-usa-from-india" className="text-nav font-semibold hover:underline">
            Send from India guide →
          </Link>
          <Link href={categoryHref("rakhi-hampers")} className="text-nav font-semibold hover:underline">
            Rakhi Hampers →
          </Link>
          <Link href="/shipping" className="text-nav font-semibold hover:underline">
            Shipping info →
          </Link>
        </div>
      </section>

      <WhyTrustUsSection />

      <GoogleReviews data={googleReviews} />

      <HomeSeoSection />

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-primary text-center mb-2">More Questions?</h2>
        <p className="text-center text-sm text-slate-500 mb-6">
          Quick answers below — or{" "}
          <Link href="/faq" className="text-nav hover:underline">
            see the full FAQ
          </Link>
          .
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {homeSeoContent.faqs.map((faq) => (
            <details key={faq.q} className="border border-slate-200 rounded-xl p-5 bg-white">
              <summary className="font-semibold text-primary cursor-pointer text-sm">{faq.q}</summary>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
