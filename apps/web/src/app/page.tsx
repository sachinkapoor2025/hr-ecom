import type { Metadata } from "next";
import Link from "next/link";
import { categoryHref } from "@/lib/category-urls";
import { applyInlineLinks, createInlineLinkBudget } from "@/lib/inline-links";
import { HomeHero } from "@/components/HomeHero";
import { CategoryShopIcons } from "@/components/CategoryShopIcons";
import { GoogleReviews } from "@/components/GoogleReviews";
import { getGoogleReviews } from "@/lib/google-reviews";
import { HomeProductCard } from "@/components/HomeProductCard";
import { FastSellingSection } from "@/components/FastSellingSection";
import { FlashSaleSection } from "@/components/FlashSaleSection";
import { HomeSeoSection } from "@/components/HomeSeoSection";
import { HomeRakshaBandhan2026Section } from "@/components/HomeRakshaBandhan2026Section";
import { TrustStrip } from "@/components/TrustStrip";
import { UsarakhiShareEmotionsBanner } from "@/components/UsarakhiShareEmotionsBanner";
import { IndiaBuyerBanner } from "@/components/IndiaBuyerBanner";
import { WhyTrustUsSection } from "@/components/WhyTrustUsSection";
import { JsonLd } from "@/components/JsonLd";
import { site, homeCategoryOrder, RAKHI_CATEGORY_LABELS } from "@/lib/site";
import { homeSeoContent } from "@/lib/content/home-seo";
import { getHomeBanners } from "@/lib/independence-day-hero";
import {
  getCatalogProduct,
  getCatalogProductsByCategory,
  mergeProductsPreferExisting,
} from "@/lib/catalog-fallback";
import { pickHomeCategoryProducts } from "@/lib/home-category-products";
import { loadProducts } from "@/lib/product-loader";
import { faqJsonLd, howToSendRakhiJsonLd, pageMetadata } from "@/lib/seo";
import { FLASH_COMBO_SALE_SLUG, isFlashComboSaleActive, type Product } from "@hr-ecom/shared";

export const metadata: Metadata = pageMetadata({
  title: "Send Rakhi to USA Online | Rakhi Delivery USA | UsaRakhi",
  description:
    "Send rakhi to USA with domestic delivery — order from India with INR/UPI, or buy rakhi online USA. Designer rakhis, combos, hampers, and 5 business day nationwide shipping.",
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
    (product) => product.published !== false && rakhiCategorySlugs.has(product.categorySlug)
  );

  const productsByCategory = homeCategoryOrder.map((slug) => ({
    slug,
    name: RAKHI_CATEGORY_LABELS[slug],
    products: pickHomeCategoryProducts(rakhiProducts, slug),
  }));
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
      <HomeHero banners={getHomeBanners()} />
      <UsarakhiShareEmotionsBanner />
      <CategoryShopIcons />
      <FlashSaleSection product={flashCombo} />
      <TrustStrip />
      <IndiaBuyerBanner />
      <FastSellingSection products={rakhiProducts} />

      {productsByCategory.map((section) =>
        section.products.length > 0 ? (
          <section key={section.slug} className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl md:text-2xl font-bold text-primary capitalize">{section.name}</h2>
              <Link href={categoryHref(section.slug)} className="text-nav font-semibold text-sm hover:underline">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 items-stretch">
              {section.products.map((p) => (
                <HomeProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        ) : null
      )}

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

      <HomeRakshaBandhan2026Section />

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
