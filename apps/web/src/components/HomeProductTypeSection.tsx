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
  showAll = false,
}: {
  id: string;
  title: string;
  href?: string;
  products: Product[];
  /** Drop the page container when the section sits inside another padded layout. */
  embedded?: boolean;
  /** Location occasion blocks list the full catalog instead of the homepage preview. */
  showAll?: boolean;
}) {
  const pictured = products.filter(
    (product) => product.published !== false && productHasListingImage(product)
  );
  const visible = showAll ? pictured : pictured.slice(0, 5);
  if (visible.length === 0) return null;

  return (
    <section id={id} className={`${embedded ? "py-8" : "max-w-7xl mx-auto px-4 py-8"}`} aria-labelledby={`${id}-heading`}>
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 id={`${id}-heading`} className="font-serif text-2xl text-[#183a68] sm:text-3xl">
          {title}
        </h2>
        {href && !showAll && pictured.length > 5 ? (
          <Link href={href} className="shrink-0 text-sm font-semibold text-nav hover:underline">
            View all
          </Link>
        ) : null}
      </div>
      <div className="grid grid-cols-2 items-stretch gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {visible.map((product) => (
          <HomeProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
