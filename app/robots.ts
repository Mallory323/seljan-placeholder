import type { MetadataRoute } from "next";

import { isIndexableDeployment, siteUrl } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: isIndexableDeployment
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
