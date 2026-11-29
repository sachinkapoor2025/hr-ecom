import Link from "next/link";
import type { Product } from "@hr-ecom/shared";
import { HomeProductCard } from "@/components/HomeProductCard";

export function CountryProductRow({
  id,
  heading,
  href,
  products,
  tone = "cream",
}: {
  id: string;
  heading: string;
  href: string;
  products: Product[];
  tone?: "cream" | "white";
}) {
  if (products.length === 0) return null;
  return (
    <section className={tone === "white" ? "bg-white" : "bg-[#f6f3ee]"} aria-labelledby={id}>
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 id={id} className="font-serif text-3xl text-[#183a68] sm:text-4xl">
            {heading}
          </h2>
          <Link href={href} className="shrink-0 text-sm font-semibold text-[#183a68] hover:underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {products.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
