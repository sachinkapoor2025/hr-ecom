import Link from "next/link";
import type { Product } from "@hr-ecom/shared";
import { HomeProductCard } from "@/components/HomeProductCard";
import { productHasListingImage } from "@/lib/product-listing";

export function HomeProductTypeSection({
  id,
  title,
  href,
  products,
}: {
  id: string;
  title: string;
  href?: string;
  products: Product[];
}) {
  const visible = products.filter(
    (product) => product.published !== false && productHasListingImage(product)
  );
  if (visible.length === 0) return null;

  return (
    <section id={id} className="max-w-7xl mx-auto px-4 py-8" aria-labelledby={`${id}-heading`}>
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 id={`${id}-heading`} className="font-serif text-3xl text-[#183a68]">
          {title}
        </h2>
        {href ? (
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
