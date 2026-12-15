import type { MetadataRoute } from "next";
import { api } from "@/lib/api";
import { isRakhiContentHidden, isRakhiSeasonPaused, textMentionsRakhi, type Product } from "@hr-ecom/shared";
import { siteUrl } from "@/lib/env";
import { categoryHref } from "@/lib/category-urls";
import { getCatalogProducts } from "@/lib/catalog-fallback";
import { loadBlossompotProducts } from "@/lib/blossompot-catalog";
import { loadOrangeCountyOccasionProducts } from "@/lib/orange-county-occasion";
import { categoryOrder } from "@/lib/site";
import { valentineDayPages } from "@/lib/valentines-week";
import { listAllBlogPosts } from "@/lib/content/blog-posts";
import { allCollectionSlugs } from "@/lib/collections";
import { allSeoLocationSlugs, locationPublicPath } from "@/lib/content/seo-data";

function mergeProducts(apiProducts: Product[]): Product[] {
  const bySlug = new Map(apiProducts.map((p) => [p.slug, p]));
  for (const p of getCatalogProducts()) {
    if (!bySlug.has(p.slug)) bySlug.set(p.slug, p);
  }
  for (const p of loadOrangeCountyOccasionProducts()) {
    if (!bySlug.has(p.slug)) bySlug.set(p.slug, p);
  }
  for (const p of loadBlossompotProducts()) {
    if (!bySlug.has(p.slug)) bySlug.set(p.slug, p);
  }
  return [...bySlug.values()];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/products`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/reviews`, lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: `${siteUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/shipping`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/raksha-bandhan`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/diwali`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/bhai-dooj`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/send-christmas-gifts-from-india`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/send-christmas-gifts-worldwide`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/send-new-year-gifts-from-india`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/send-new-year-gifts-worldwide`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/flower-to-usa`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/cakes-to-usa`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/hampers-to-usa`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/combo-to-usa`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/christmas-gifts-to-usa`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/valentines-day-gifts-to-usa`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    ...valentineDayPages().map((day) => ({
      url: `${siteUrl}${day.path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: `${siteUrl}/new-year-gifts-to-usa`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    {
      url: `${siteUrl}/send-rakhi-from-india`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    {
      url: `${siteUrl}/gifts-from-uk`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/gifts-from-canada`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    { url: `${siteUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteUrl}/returns`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/press`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/llms.txt`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
    { url: `${siteUrl}/llms-full.txt`, lastModified: now, changeFrequency: "daily", priority: 0.5 },
    { url: `${siteUrl}/humans.txt`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];

  const categoryRoutes = categoryOrder.map((slug) => ({
    url: `${siteUrl}${categoryHref(slug)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const locationRoutes = allSeoLocationSlugs().map((slug) => ({
    url: `${siteUrl}${locationPublicPath(slug)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: slug.includes("los-angeles") || slug.includes("san-") ? 0.8 : 0.72,
  }));

  const blogRoutes = listAllBlogPosts().map((p) => ({
    url: `${siteUrl}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const collectionRoutes = allCollectionSlugs().map((slug) => ({
    url: `${siteUrl}/collections/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  let apiProducts: Product[] = [];
  try {
    const productsData = await api<{ products: Product[] }>("/products");
    apiProducts = productsData.products;
  } catch {
    apiProducts = [];
  }

  const productRoutes = mergeProducts(apiProducts)
    .filter((p) => !isRakhiSeasonPaused(p))
    .map((p) => ({
    url: `${siteUrl}/products/${p.slug}`,
    lastModified: new Date(p.updatedAt ?? now),
    changeFrequency: "weekly" as const,
    priority: p.categorySlug === "rakhi-hampers" ? 0.85 : 0.8,
  }));

  const routes = [
    ...staticRoutes,
    ...categoryRoutes,
    ...locationRoutes,
    ...blogRoutes,
    ...collectionRoutes,
    ...productRoutes,
  ];
  if (!isRakhiContentHidden()) return routes;
  return routes.filter((route) => {
    try {
      return !textMentionsRakhi(new URL(route.url).pathname.replace(/[-_/]+/g, " "));
    } catch {
      return true;
    }
  });
}
