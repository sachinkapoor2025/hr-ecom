import { cdnUploadUrl, resolveProductImageUrl } from "@hr-ecom/shared";
import { categoryHref } from "@/lib/category-urls";

export type CategoryShopIcon = {
  id: string;
  label: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
};

function iconSrc(pathOrCdn: string): string {
  return resolveProductImageUrl(pathOrCdn) || pathOrCdn;
}

/**
 * FNP-style “shop by category” icons on the homepage.
 * Each tile opens the matching category or collection of related products.
 */
export const CATEGORY_SHOP_ICONS: CategoryShopIcon[] = [
  {
    id: "single-rakhi",
    label: "Single Rakhi",
    href: categoryHref("single-rakhi"),
    imageSrc: cdnUploadUrl("2026/03/Om-Single-Rakhi-1-e1779466859856.png"),
    imageAlt: "Single designer Om Rakhi",
  },
  {
    id: "bhaiya-bhabhi",
    label: "Bhaiya-Bhabhi Rakhi",
    href: categoryHref("bhaiya-bhabhi-rakhi"),
    imageSrc: cdnUploadUrl("2026/04/Bhai-Bhabhi-Lumba-Rakhi-Set-e1776082926101.jpg"),
    imageAlt: "Bhaiya Bhabhi Rakhi set",
  },
  {
    id: "rakhi-combos",
    label: "Rakhi Combos",
    href: categoryHref("rakhi-combo"),
    imageSrc: cdnUploadUrl("2026/05/fercho.png"),
    imageAlt: "Rakhi combo with chocolates",
  },
  {
    id: "rakhi-hampers",
    label: "Rakhi Hampers",
    href: categoryHref("rakhi-hampers"),
    imageSrc: iconSrc("/uploads/orange-county/TFUSRH2026-24/TFUSRH2026-24a.jpg"),
    imageAlt: "Premium Rakhi gift hamper",
  },
  {
    id: "kids-rakhi",
    label: "Kids Rakhi",
    href: categoryHref("kids-rakhi"),
    imageSrc: cdnUploadUrl("2026/04/Chhota-Bheem-Kids-Rakhi-with-Assorted-Chocolates-e1775565435556.jpg"),
    imageAlt: "Kids Rakhi with chocolates",
  },
  {
    id: "lumba-rakhi",
    label: "Lumba Rakhi",
    href: categoryHref("lumba-rakhi"),
    imageSrc: cdnUploadUrl("2026/05/peech-lumba-rakhi-1-e1779548761607.jpg"),
    imageAlt: "Lumba Rakhi for Bhabhi",
  },
  {
    id: "set-of-2",
    label: "Set of 2 Rakhi",
    href: categoryHref("2-set-rakhi"),
    imageSrc: iconSrc("/uploads/orange-county/TFPRD00315-337/TFPRD00315-337-SETOF2.jpg"),
    imageAlt: "Set of 2 designer Rakhis",
  },
  {
    id: "with-sweets",
    label: "With Sweets",
    href: "/collections/rakhi-with-sweets",
    imageSrc: iconSrc("/uploads/orange-county/TFUSRH2026-38/TFUSRH2026-38a.jpg"),
    imageAlt: "Rakhi gift hamper with sweets",
  },
  {
    id: "with-chocolates",
    label: "With Chocolates",
    href: "/collections/rakhi-with-chocolates",
    imageSrc: cdnUploadUrl("2026/05/fercho.png"),
    imageAlt: "Rakhi with Ferrero Rocher chocolates",
  },
  {
    id: "with-dryfruits",
    label: "With Dryfruits",
    href: "/collections/rakhi-with-dryfruits",
    imageSrc: iconSrc("/uploads/orange-county/TFUSA003/TFUSA003A.jpg"),
    imageAlt: "Rakhi with dry fruits and nuts",
  },
  {
    id: "rakhi-sets",
    label: "Rakhi Sets",
    href: "/collections/rakhi-sets",
    imageSrc: iconSrc("/uploads/orange-county/MD005SET5/MD005SET5.jpg"),
    imageAlt: "Multi-piece Rakhi sets",
  },
];
