import type { MetadataRoute } from "next";
import { IS_INDEXABLE, SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Fuori produzione non si blocca il crawling: i crawler devono poter leggere il meta noindex.
  if (!IS_INDEXABLE) return { rules: { userAgent: "*", allow: "/" } };

  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/inserimento-spettacoli"] },
    sitemap: `${SITE_URL.replace(/\/$/, "")}/sitemap.xml`,
  };
}
