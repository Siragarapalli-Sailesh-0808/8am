import type { MetadataRoute } from "next";
import { FEATURE_MODULES } from "@/lib/features";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/parents",
    "/institutions",
    "/features",
    "/company",
    "/contact",
    "/demo",
    "/privacy",
    "/terms",
    ...FEATURE_MODULES.map(({ id }) => `/features/${id}`),
  ];
  return routes.map((r) => ({
    url: `${SITE_URL}${r}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}
