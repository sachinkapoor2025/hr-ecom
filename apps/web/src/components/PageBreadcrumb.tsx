import { Breadcrumbs } from "@/components/Breadcrumbs";

/** Storefront trail: Home / Shop / current page. */
export function PageBreadcrumb({
  current,
  parents = [],
}: {
  current: string;
  parents?: { label: string; href: string }[];
}) {
  return (
    <Breadcrumbs
      items={[
        { label: "Home", href: "/" },
        { label: "Shop", href: "/products" },
        ...parents,
        { label: current },
      ]}
    />
  );
}
