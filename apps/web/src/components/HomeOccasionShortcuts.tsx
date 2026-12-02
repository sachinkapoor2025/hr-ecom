import Link from "next/link";

const shortcuts = [
  { href: "/christmas", label: "Christmas" },
  { href: "/new-year", label: "New Year" },
  { href: "/valentines-day#flowers", label: "Flowers" },
  { href: "/valentines-day#cakes", label: "Cakes" },
  { href: "/valentines-day#hampers", label: "Hampers" },
  { href: "/valentines-day", label: "Valentine's gifts" },
] as const;

export function HomeOccasionShortcuts() {
  return (
    <nav aria-label="Shop by occasion" className="max-w-7xl mx-auto px-4 py-4">
      <ul className="flex gap-2 overflow-x-auto pb-1">
        {shortcuts.map((item) => (
          <li key={item.href} className="shrink-0">
            <Link
              href={item.href}
              className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-primary hover:border-nav hover:text-nav"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
