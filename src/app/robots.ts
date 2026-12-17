import type { MetadataRoute } from "next";
import { absolute } from "@/lib/seo";
import { allowIndexing } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: allowIndexing ? [{ userAgent: "*", allow: "/", disallow: ["/api/"] }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: absolute("/sitemap.xml"),
  };
}
