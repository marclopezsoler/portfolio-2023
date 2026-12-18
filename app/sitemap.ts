import type { MetadataRoute } from "next";

import works from "./_data/data";
import { Lang, localePath } from "./_data/i18n";

export const dynamic = "force-static";

const baseUrl = "https://marclopez.xyz";
const langs: Lang[] = ["en", "es", "ca"];

function entry(
  path: string,
  lastModified: Date,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number
): MetadataRoute.Sitemap {
  const languages = {
    en: `${baseUrl}${localePath("en", path)}`,
    es: `${baseUrl}${localePath("es", path)}`,
    ca: `${baseUrl}${localePath("ca", path)}`,
    "x-default": `${baseUrl}${localePath("en", path)}`,
  };
  return langs.map((lang) => ({
    url: `${baseUrl}${localePath(lang, path)}`,
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-18");
  return [
    ...entry("/", lastModified, "monthly", 1),
    ...entry("/work", lastModified, "monthly", 0.9),
    ...entry("/about", lastModified, "monthly", 0.8),
    ...entry("/contact", lastModified, "yearly", 0.5),
    ...works.flatMap((work) =>
      entry(`/work/${work.id}`, lastModified, "monthly", 0.8)
    ),
  ];
}
