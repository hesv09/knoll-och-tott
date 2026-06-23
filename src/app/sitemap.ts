import { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { guides } from "@/content/guides";
import { siteConfig } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const staticPages = [
    { url: base, priority: 1.0 },
    { url: `${base}/tjanster`, priority: 0.9 },
    { url: `${base}/koksrenovering`, priority: 0.8 },
    { url: `${base}/koksmontering`, priority: 0.8 },
    { url: `${base}/referensprojekt`, priority: 0.8 },
    { url: `${base}/rot-avdrag`, priority: 0.8 },
    { url: `${base}/sa-arbetar-vi`, priority: 0.7 },
    { url: `${base}/om-oss`, priority: 0.7 },
    { url: `${base}/guider`, priority: 0.7 },
    { url: `${base}/kontakt`, priority: 0.9 },
  ].map(({ url, priority }) => ({
    url,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority,
  }));

  const servicePages = services.map((s) => ({
    url: `${base}/tjanster/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const projectPages = projects.map((p) => ({
    url: `${base}/referensprojekt/${p.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const guidePages = guides.map((g) => ({
    url: `${base}/guider/${g.slug}`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...servicePages, ...projectPages, ...guidePages];
}
