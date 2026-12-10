import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ProductDetailClient } from "./ProductDetailClient";
import { breadcrumbJsonLd, faqJsonLd, productJsonLd, productPageMetadata } from "@/lib/seo";
import { faqsForProduct } from "@/lib/content/product-faqs";
import { resolveImageUrl } from "@/lib/images";
import { loadProduct, loadRelatedProducts, getStaticProductSlugs } from "@/lib/product-loader";
import { api } from "@/lib/api";
import { shopCategoryHref } from "@/lib/category-urls";
import { getCategoryPageSeo } from "@/lib/content/category-seo";
import { isFestiveCategorySlug, type Product } from "@hr-ecom/shared";
import { sheetProductSeo } from "@/lib/content/seo-sheet";
import { categoryMetaKeywords } from "@/lib/content/seo-catalog";

const CATEGORY_LANDING: Record<string, { href: string; label: string }> = {
  "orange-county-flowers": { href: "/flower-to-usa", label: "Flowers" },
  "orange-county-cakes": { href: "/cakes-to-usa", label: "Cakes" },
  "orange-county-hampers": { href: "/hampers-to-usa", label: "Hampers" },
  "gift-combos": { href: "/combo-to-usa", label: "Combo Products" },
};

function categoryBreadcrumbLabel(categorySlug: string): string {
  const seo = getCategoryPageSeo(categorySlug);
  if (seo?.h1) {
    // "Send Single Rakhi to USA" → "Single Rakhi"
    return seo.h1.replace(/^Send\s+/i, "").replace(/\s+to USA$/i, "").trim();
  }
  return categorySlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

interface Props {
  params: Promise<{ slug: string }>;
}

function productSearchKeywords(product: Product): string {
  const festiveSlug = [product.categorySlug, ...(product.additionalCategorySlugs ?? [])].find((slug) =>
    isFestiveCategorySlug(slug)
  );
  const festive = festiveSlug ? categoryMetaKeywords(festiveSlug) : undefined;
  const parts = [product.name, ...(product.tags ?? [])];
  if (festive) parts.push(festive);
  const giftCategory =
    product.categorySlug === "gift-combos" || product.categorySlug.startsWith("orange-county-");
  if (!isFestiveCategorySlug(product.categorySlug) && !giftCategory) parts.push("send rakhi to USA");
  parts.push("UsaRakhi");
  return parts.filter(Boolean).join(", ");
}

/**
 * Always SSR from the live products API. Static ISR + stale-while-revalidate (~1 year)
 * was serving prerendered catalog prices ($1.50) while the API returned $14.72 — flipping
 * product:price:amount and % OFF between requests / edge caches.
 */
export const dynamic = "force-dynamic";
export const revalidate = 0;

/** Keep for discoverability; with force-dynamic these are not baked as static HTML. */
export async function generateStaticParams() {
  const slugs = getStaticProductSlugs();
  if (slugs.length > 0) {
    return slugs.map((slug) => ({ slug }));
  }
  try {
    const data = await api<{ products: Product[] }>("/products", { revalidate: 300 });
    return data.products.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await loadProduct(slug);
  if (!p) return { title: "Product" };

  const sheet = sheetProductSeo(p.name);
  const savedTitle = p.seoTitle?.trim();
  const title = sheet?.title ?? (savedTitle && savedTitle.startsWith(p.name) ? savedTitle : p.name);

  return productPageMetadata({
    title,
    seoDescription: sheet?.description ?? p.seoDescription,
    description: sheet?.description ?? p.description,
    path: `/products/${slug}`,
    price: p.price,
    currency: p.currency,
    ogImage: resolveImageUrl(p.images?.[0]),
    keywords: sheet?.keywords ?? productSearchKeywords(p),
    absoluteTitle: Boolean(sheet),
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) redirect("/");

  const relatedProducts = await loadRelatedProducts(product.categorySlug, product.slug);

  const landing = CATEGORY_LANDING[product.categorySlug];
  const categoryLabel = landing?.label ?? categoryBreadcrumbLabel(product.categorySlug);
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/products" },
    { label: categoryLabel, href: landing?.href ?? shopCategoryHref(product.categorySlug) },
    { label: product.name },
  ];

  return (
    <>
      <JsonLd
        data={[
          // Same `product` from loadProduct as the visible price / OG meta.
          productJsonLd(product),
          breadcrumbJsonLd(crumbs.map((c) => ({ name: c.label, path: c.href ?? `/products/${slug}` }))),
          faqJsonLd(faqsForProduct(product.categorySlug)),
        ]}
      />
      <div className="max-w-6xl mx-auto px-4 pt-6">
        <Breadcrumbs items={crumbs} />
      </div>
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}
