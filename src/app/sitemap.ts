import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { pages } from "@/lib/pages";
import { newsPosts } from "@/lib/investor";

export default function sitemap(): MetadataRoute.Sitemap {
  const top: Record<string, number> = { "/about": 0.8, "/services": 0.9, "/investor-information": 0.8, "/contact": 0.7, "/open-account": 0.9, "/pms": 0.8 };
  const routes = [
    { path: "", priority: 1 },
    ...pages.map((p) => ({ path: p.href, priority: top[p.href] ?? (p.group === "legal" ? 0.3 : 0.6) })),
    ...newsPosts.map((p) => ({ path: p.href, priority: 0.4 })),
  ];
  const seen = new Set<string>();
  return routes
    .filter((r) => (seen.has(r.path) ? false : (seen.add(r.path), true)))
    .map((r) => ({ url: `${SITE_URL}${r.path}`, changeFrequency: "monthly", priority: r.priority }));
}
