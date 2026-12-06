import Link from "next/link";
import type { Product } from "@hr-ecom/shared";
import { HomeProductCard } from "@/components/HomeProductCard";
import { productHasListingImage } from "@/lib/product-listing";

export function HomeProductTypeSection({
  id,
  title,
  href,
  products,
  embedded = false,
  showViewAll = false,
}: {
  id: string;
  title: string;
  href?: string;
  products: Product[];
  /** Drop the page container when the section sits inside another padded layout. */
  embedded?: boolean;
  /** Show the section link even when four or fewer products are on screen. */
  showViewAll?: boolean;
}) {
  const pictured = products.filter(
    (product) => product.published !== false && productHasListingImage(product)
  );
  const visible = pictured.slice(0, 10);
  if (visible.length === 0) return null;

  return (
    <section id={id} className={`${embedded ? "py-8" : "max-w-7xl mx-auto px-4 py-8"}`} aria-labelledby={`${id}-heading`}>
      <div className="mb-5 flex items-end justify-between gap-4">
        <h1 id={`${id}-heading`} className="font-serif text-2xl font-bold text-[#183a68] sm:text-3xl">
          {title}
        </h1>
        {href && (showViewAll || pictured.length > 4) ? (
          <Link href={href} className="shrink-0 text-sm font-semibold text-nav hover:underline">
            View all
          </Link>
        ) : null}
      </div>
      <div className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 lg:grid-cols-5">
        {visible.map((product) => (
          <HomeProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
