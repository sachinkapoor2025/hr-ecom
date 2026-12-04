export type ExploreMoreLink = {
  label: string;
  href: string;
};

export type ExploreMoreGroup = {
  heading: string;
  links: ExploreMoreLink[];
};

/** Product-page explore links: the main shop categories only. */
export const EXPLORE_MORE_GROUPS: ExploreMoreGroup[] = [
  {
    heading: "Shop",
    links: [
      { label: "Flowers", href: "/flower-to-usa" },
      { label: "Cakes", href: "/cakes-to-usa" },
      { label: "Hampers", href: "/hampers-to-usa" },
      { label: "Christmas gifts", href: "/christmas-gifts-to-usa" },
      { label: "New Year gifts", href: "/new-year-gifts-to-usa" },
      { label: "Valentine's Day gifts", href: "/valentines-day-gifts-to-usa" },
    ],
  },
];
