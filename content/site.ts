export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3100";
export const isIndexableDeployment =
  process.env.NEXT_PUBLIC_DEPLOYMENT_ENV === "production" &&
  ["https://seljan.com", "https://www.seljan.com"].includes(siteUrl);

export const site = {
  name: "Seljan Company Inc.",
  shortName: "Seljan",
  tagline: "Thinking outside the box · Plastic & Metal Manufacturing",
  founded: 1967,
  description:
    "Seljan Company Inc. — precision metals and plastics manufacturing in Lake Mills, Wisconsin since 1967.",
  blurb:
    "Family-owned manufacturing since 1967. Metals and plastics engineered in Lake Mills, Wisconsin.",
  contact: {
    street: "100 S CP Avenue",
    city: "Lake Mills",
    state: "WI",
    postalCode: "53551",
    country: "US",
    phone: "920-648-2406",
    email: "sales@seljan.com",
    hours: "Office hours Mon–Fri 7:30–4:00 · Plant 24/6",
    weekdayHours: "7:30 am – 4:00 pm",
    weekendHours: "Closed",
    plantHours: "24/6"
  }
} as const;

export function yearsInBusiness(at: Date = new Date()): number {
  const year = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      year: "numeric"
    }).format(at)
  );
  return year - site.founded;
}

export type NavLink = {
  href: string;
  label: string;
  cta?: boolean;
};

export const nav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Our Brands" },
  { href: "/about", label: "About" },
  { href: "/employment", label: "Employment" },
  { href: "/contact", label: "Get a Quote", cta: true }
];

export const footerNav = [
  { href: "/products", label: "Our Brands" },
  { href: "/about", label: "About" },
  { href: "/employment", label: "Employment" },
  { href: "/contact", label: "Contact" }
];
