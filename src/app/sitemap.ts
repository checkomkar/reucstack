import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-data";
import { site } from "@/lib/site";

// Change this when page content changes. A date that moves on every build teaches crawlers to ignore it.
const pagesUpdated = "2026-12-26";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/services", "/pricing", "/about", "/blog", "/contact"].map((p) => ({ url: `${site.url}${p}`, lastModified: pagesUpdated })),
    ...blogPosts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.updated })),
  ];
}
