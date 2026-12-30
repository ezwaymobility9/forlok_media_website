import type { MetadataRoute } from "next";
import { NAV, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...NAV.map((item) => ({ url: `${SITE_URL}${item.href}` }))];
}
