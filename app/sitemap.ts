import type { MetadataRoute } from "next";

import works from "./_data/data";

export const dynamic = "force-static";

const baseUrl = "https://marclopez.xyz";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-18");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/work`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "yearly", priority: 0.5 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = works.map((work) => ({
    url: `${baseUrl}/work/${work.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
