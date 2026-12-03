import type { Metadata } from "next";
import Link from "next/link";
import { categoryHref } from "@/lib/category-urls";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";
import { FestivalBannerCarousel } from "@/components/FestivalBannerCarousel";
import { GiftsToUsaSection } from "@/components/GiftsToUsaSection";
import { GoogleReviews } from "@/components/GoogleReviews";
import { getGoogleReviews } from "@/lib/google-reviews";
import { HomeProductTypeSection } from "@/components/HomeProductTypeSection";
import { BestSellersSection } from "@/components/BestSellersSection";
import { FlashSaleSection } from "@/components/FlashSaleSection";
import { HomeSeoSection } from "@/components/HomeSeoSection";
import { TrustStrip } from "@/components/TrustStrip";
import { IndiaBuyerBanner } from "@/components/IndiaBuyerBanner";
import { WhyTrustUsSection } from "@/components/WhyTrustUsSection";
import { JsonLd } from "@/components/JsonLd";
import { site, homeCategoryOrder } from "@/lib/site";
import { homeSeoContent } from "@/lib/content/home-seo";
import {
  getCatalogProduct,
  getCatalogProductsByCategory,
  mergeProductsPreferExisting,
} from "@/lib/catalog-fallback";
import { loadProducts } from "@/lib/product-loader";
import { resolveImageUrl } from "@/lib/images";
import { loadPicturedOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { loadStorefrontSections } from "@/lib/storefront-sections";
import { faqJsonLd, howToSendRakhiJsonLd, pageMetadata } from "@/lib/seo";
import { FLASH_COMBO_SALE_SLUG, isFlashComboSaleActive, isRakhiPrimaryProduct, type Product } from "@hr-ecom/shared";

export const metadata: Metadata = pageMetadata({
  title: "Send Rakhi to USA Online | Rakhi Delivery USA | UsaRakhi",
  description:
    "Send Christmas, New Year, Valentine's, and Rakhi gifts to the USA. Shop gifts from the UK and Canada, plus designer rakhis, with domestic delivery.",
  path: "/",
  absoluteTitle: true,
  keywords:
    "send rakhi to usa, rakhi delivery usa, buy rakhi online usa, send rakhi to usa from india, rakhi store usa, rakhi gifts to usa, single rakhi, bhaiya bhabhi rakhi, rakhi combos, rakhi hampers, kids rakhi, lumba rakhi",
});

function pickFlowerCakeHamper(products: Product[]): Product[] {
  const flowers = products.filter((product) => product.categorySlug === "orange-county-flowers");
  const cakes = products.filter((product) => product.categorySlug === "orange-county-cakes");
  const hampers = products.filter((product) => product.categorySlug === "orange-county-hampers");
  const picked: Product[] = [];
  const seen = new Set<string>();
  for (const product of [flowers[0], cakes[0], hampers[0]]) {
    if (!product || seen.has(product.slug)) continue;
    picked.push(product);
    seen.add(product.slug);
  }
  for (const product of [...flowers, ...cakes, ...hampers]) {
    if (picked.length >= 4) break;
    if (seen.has(product.slug)) continue;
    picked.push(product);
    seen.add(product.slug);
  }
  return picked;
}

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

  const newGifts = loadPicturedOrangeCountyOccasionProducts("storefront");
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
  const homeSections = sections
    .filter((section) => section.id !== "home-diwali" && section.id !== "home-bhai-dooj")
    .map((section) => ({
      ...section,
      products: section.products.filter((product) => !isRakhiPrimaryProduct(product)),
    }))
    .filter((section) => section.products.length > 0);
  const bestSellerMix = pickFlowerCakeHamper(newGifts);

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
      <BestSellersSection products={bestSellerMix} curated />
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
      <TrustStrip />
      <IndiaBuyerBanner />
      <GoogleReviews data={googleReviews} />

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
