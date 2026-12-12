import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HomeProductCard } from "@/components/HomeProductCard";
import { JsonLd } from "@/components/JsonLd";
import { sheetPage } from "@/lib/content/seo-sheet";
import { loadFlowerCakeCombos } from "@/lib/orange-county-occasion";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  ...sheetPage("/combo-to-usa"),
  path: "/combo-to-usa",
  absoluteTitle: true,
});

export const revalidate = 60;

export default function CombosPage() {
  const products = loadFlowerCakeCombos();
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/products" },
            { name: "Combo Products", path: "/combo-to-usa" },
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
        Flower and cake combinations. Each card shows the bouquet and the cake together. The price is the
        combo price.
      </p>
      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 items-stretch gap-4 md:grid-cols-3 lg:grid-cols-5">
          {products.map((product) => (
            <HomeProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
