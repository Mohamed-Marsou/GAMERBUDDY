import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["", 1],
    ["/case-study", 0.8],
    ["/faq", 0.8],
    ["/support", 0.6],
    ["/changelog", 0.5],
    ["/privacy", 0.3],
    ["/terms", 0.3],
  ];
  return pages.map(([path, priority]) => ({ url: `${site.url}${path}`, lastModified: new Date(), changeFrequency: "monthly", priority }));
}
