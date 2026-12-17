import type { Metadata } from "next";

import { site, siteUrl } from "./site";

type PageMetadata = {
  description: string;
  path: `/${string}` | "/";
  title: string;
};

export function pageMetadata({ description, path, title }: PageMetadata): Metadata {
  const url = new URL(path, siteUrl).toString();
  const fullTitle = `${title} | ${site.shortName}`;
  const image = new URL("/images/seljan-building.webp", siteUrl).toString();

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url,
      title: fullTitle,
      description,
      images: [{ url: image, width: 3_426, height: 1_248, alt: `${site.name} facility` }]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image]
    }
  };
}
