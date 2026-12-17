import type { Metadata } from "next";
import localFont from "next/font/local";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site, siteUrl } from "@/content/site";

import "./globals.css";

const display = localFont({
  src: "./fonts/teko-latin.woff2",
  weight: "500 700",
  variable: "--font-display",
  display: "swap"
});

const body = localFont({
  src: [
    { path: "./fonts/barlow-400-latin.woff2", weight: "400" },
    { path: "./fonts/barlow-500-latin.woff2", weight: "500" },
    { path: "./fonts/barlow-600-latin.woff2", weight: "600" },
    { path: "./fonts/barlow-700-latin.woff2", weight: "700" }
  ],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${site.name} | Metals & Plastics Manufacturing`,
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    title: `${site.name} | Metals & Plastics Manufacturing`,
    description: site.description,
    images: [
      {
        url: "/images/seljan-building.webp",
        width: 3426,
        height: 1248,
        alt: `${site.name} facility`
      }
    ]
  }
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Manufacturer",
  name: site.name,
  url: siteUrl,
  description: site.description,
  foundingDate: String(site.founded),
  telephone: site.contact.phone,
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.street,
    addressLocality: site.contact.city,
    addressRegion: site.contact.state,
    postalCode: site.contact.postalCode,
    addressCountry: site.contact.country
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
