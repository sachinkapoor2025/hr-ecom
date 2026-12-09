import type { Metadata } from "next";
import Link from "next/link";
import { HomeProductCard } from "@/components/HomeProductCard";
import { ProductGrid } from "@/components/ProductGrid";
import type { ProductSort } from "@/components/ProductSortBar";
import { SearchTracker } from "@/components/SearchTracker";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { loadProducts } from "@/lib/product-loader";
import type { Product } from "@hr-ecom/shared";
import {
  loadPicturedOrangeCountyOccasionProducts,
  type OccasionCatalogScope,
} from "@/lib/orange-county-occasion";

/** Match PDP: no ISR HTML with stale product prices. */
export const dynamic = "force-dynamic";
export const revalidate = 0;

interface Props {
  searchParams: Promise<{ search?: string; category?: string; sort?: string }>;
}

const SORT_VALUES: ProductSort[] = ["featured", "price-asc", "price-desc", "name-asc", "name-desc"];

function resolveSort(raw?: string): ProductSort {
  return SORT_VALUES.includes(raw as ProductSort) ? (raw as ProductSort) : "featured";
}

const SHOP_SECTIONS: {
  slug: string;
  name: string;
  scope: OccasionCatalogScope;
  href: string;
  description: string;
}[] = [
  {
    slug: "christmas",
    name: "Christmas",
    scope: "christmas",
    href: "/christmas-gifts-to-usa",
    description: "Christmas flowers, cakes, and hampers for a United States address.",
  },
  {
    slug: "new-year",
    name: "New Year",
    scope: "new-year",
    href: "/new-year-gifts-to-usa",
    description: "New Year flowers, cakes, and hampers shipped inside the United States.",
  },
  {
    slug: "valentine",
    name: "Valentine's",
    scope: "valentine",
    href: "/valentines-day-gifts-to-usa",
    description: "Valentine's flowers, cakes, and hampers for a United States address.",
  },
];

function shopSection(slug?: string) {
  return SHOP_SECTIONS.find((section) => section.slug === slug);
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  if (params.search) {
    return pageMetadata({
      title: `Search: ${params.search}`,
      description: `Search results for "${params.search}" — gifts with USA delivery from UsaRakhi.`,
      path: `/products?search=${encodeURIComponent(params.search)}`,
    });
  }
  const section = shopSection(params.category);
  if (section) {
    return pageMetadata({
      title: `${section.name} gifts to USA`,
      description: section.description,
      path: `/products?category=${section.slug}`,
    });
  }
  return pageMetadata({
    title: "Shop Christmas, New Year & Valentine's Gifts USA",
    description:
      "Shop Christmas, New Year, and Valentine's flowers, cakes, and hampers. Domestic USA delivery from UsaRakhi.",
    path: "/products",
    absoluteTitle: true,
  });
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const search = params.search;
  const section = shopSection(params.category);
  const sort = resolveSort(params.sort);
  const showGrouped = !search && !section;

  let products: Product[] = [];
  if (search) {
    try {
      products = await loadProducts({ search });
    } catch {
      products = [];
    }
  } else if (section) {
    products = loadPicturedOrangeCountyOccasionProducts(section.scope);
  }

  const sections = showGrouped
    ? SHOP_SECTIONS.map((item) => ({
        ...item,
        products: loadPicturedOrangeCountyOccasionProducts(item.scope),
      }))
    : [];

  const visibleCount = showGrouped
    ? sections.reduce((count, group) => count + group.products.length, 0)
    : products.length;

  const h1 = search ? `Search: ${search}` : section ? section.name : "Shop gifts";

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {search ? <SearchTracker query={search} resultCount={products.length} /> : null}
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          search || section ? { label: "Shop", href: "/products" } : { label: "Shop" },
          ...(search ? [{ label: `Search: ${search}` }] : section ? [{ label: h1 }] : []),
        ]}
      />
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-primary">{h1}</h1>
      </div>
      {showGrouped && (
        <p className="text-slate-600 mb-8 max-w-3xl">
          Christmas, New Year, and Valentine&apos;s flowers, cakes, and hampers. Packed in the United States and
          shipped to a US address.
        </p>
      )}

      {!search && (
        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href="/products"
            className={`px-3 py-1 rounded-full text-sm border ${!section ? "bg-nav text-white border-nav" : "border-slate-300 hover:border-nav"}`}
          >
            All
          </Link>
          {SHOP_SECTIONS.map((item) => (
            <Link
              key={item.slug}
              href={`/products?category=${item.slug}`}
              className={`px-3 py-1 rounded-full text-sm border ${section?.slug === item.slug ? "bg-nav text-white border-nav" : "border-slate-300 hover:border-nav"}`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}

      {visibleCount === 0 ? (
        <p className="text-slate-600">No products found. Try another category or search term.</p>
      ) : showGrouped ? (
        <div className="space-y-10">
          {sections.map((group) =>
            group.products.length > 0 ? (
              <section key={group.slug}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-primary">{group.name}</h2>
                  <Link href={group.href} className="text-nav font-semibold text-sm hover:underline">
                    View All →
                  </Link>
                </div>
                <div className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 lg:grid-cols-5">
                  {group.products.map((product) => (
                    <HomeProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </section>
            ) : null
          )}
        </div>
      ) : (
        <ProductGrid products={products} sort={sort} />
      )}
    </div>
  );
}
