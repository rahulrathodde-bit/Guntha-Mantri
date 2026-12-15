import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { locations } from "@/content/locations";
import { guides } from "@/content/guides";
import { posts, blogCategories } from "@/content/blog";
import { getAllProperties } from "@/content/properties";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${site.url}${p}`;
  const staticPages: [string, number][] = [
    ["/", 1], ["/properties", 0.9], ["/mumbai-3-0", 0.9], ["/navi-mumbai", 0.9], ["/locations", 0.8],
    ["/land-categories", 0.7], ["/buyers-guide", 0.7], ["/blog", 0.6], ["/about", 0.6], ["/contact", 0.6],
    ["/privacy-policy", 0.2], ["/terms", 0.2], ["/disclaimer", 0.2],
  ];
  const usedCats = new Set(posts.map((p) => p.category));
  return [
    ...staticPages.map(([p, priority]) => ({ url: u(p), priority, changeFrequency: "weekly" as const })),
    ...locations.map((l) => ({ url: u(`/locations/${l.slug}`), priority: 0.8, changeFrequency: "monthly" as const })),
    // Demo listings are excluded – they are noindexed and not real inventory.
    ...getAllProperties().filter((p) => !p.isDemo).map((p) => ({ url: u(`/properties/${p.slug}`), lastModified: p.listedAt, priority: 0.8 })),
    ...guides.map((g) => ({ url: u(`/buyers-guide/${g.slug}`), lastModified: g.updated, priority: 0.6 })),
    ...posts.map((p) => ({ url: u(`/blog/${p.slug}`), lastModified: p.updated, priority: 0.5 })),
    ...blogCategories.filter((c) => usedCats.has(c.slug)).map((c) => ({ url: u(`/blog/category/${c.slug}`), priority: 0.3 })),
  ];
}
