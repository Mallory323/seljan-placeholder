import type { MetadataRoute } from "next";

import { siteUrl } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/products", "/about", "/employment", "/contact", "/privacy"];

  return staticPaths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8
  }));
}
