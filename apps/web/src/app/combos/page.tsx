import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HomeProductCard } from "@/components/HomeProductCard";
import { JsonLd } from "@/components/JsonLd";
import { blossompotProductsByCategory } from "@/lib/blossompot-catalog";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Combo Gifts to USA | Flower, Cake, and Hamper Combos | UsaRakhi",
  description:
    "Send a flower and cake combo, a cake and hamper combo, or a flower and hamper combo to a United States address. Packed in the USA.",
  path: "/combos",
  absoluteTitle: true,
  keywords: "flower and cake combo, cake and hamper, flower and hamper, gift combos USA, UsaRakhi",
});

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function CombosPage() {
  const products = blossompotProductsByCategory("gift-combos");
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/products" },
            { name: "Combo Products", path: "/combos" },
          ]),
        ]}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/products" },
          { label: "Combo Products" },
        ]}
      />
      <h1 className="mt-6 text-3xl font-bold text-primary">Combo Products</h1>
      <p className="mt-3 max-w-3xl text-slate-700 leading-relaxed">
        Three gift combinations: flowers with cake, cake with a hamper, and flowers with a hamper. Each
        card uses that combo’s photo, name, and price. The price is the sum of the two gifts named on the
        product page.
      </p>
      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 lg:grid-cols-5">
          {products.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-slate-600">Combo gifts are not available to load right now.</p>
      )}
    </div>
  );
}
