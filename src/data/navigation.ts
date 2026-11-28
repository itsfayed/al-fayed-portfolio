export interface NavRouteItem {
  label: string;
  href: string;
  matchPrefix?: string;
}

export const PRIMARY_NAV_ITEMS: NavRouteItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise", matchPrefix: "/expertise" },
  { label: "Work", href: "/work", matchPrefix: "/work" },
  { label: "Approach", href: "/approach" },
  { label: "Contact", href: "/contact" },
];

export const DISCIPLINE_NAV_LINKS = [
  { label: "Finance & Fintech", href: "/expertise/finance-fintech" },
  { label: "Brand & Marketing Strategy", href: "/expertise/brand-marketing" },
  { label: "Creative Strategy & Execution", href: "/expertise/creative-strategy" },
] as const;
