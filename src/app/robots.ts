import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

/*
 * Everything stays crawlable on purpose. The internal pages (/design-system,
 * /experiments/kage and its /landing-pages files) are kept out of search by
 * their noindex meta tags and X-Robots-Tag headers, and a crawler can only
 * honour those if robots.txt lets it fetch the page. Disallowing them here
 * could leave their URLs indexed from outside links, without the noindex.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteConfig.url).toString(),
  };
}
