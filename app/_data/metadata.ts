import type { Metadata } from "next";

import { Lang, localePath, pageMeta, projectText } from "./i18n";
import works from "./data";

const BASE = "https://marclopez.xyz";
const OG_IMAGE = {
  url: `${BASE}/og.png`,
  width: 1200,
  height: 630,
  alt: "Marc López, Product Engineer (Full-Stack) in Barcelona",
};
const OG_LOCALE: Record<Lang, string> = {
  en: "en_US",
  es: "es_ES",
  ca: "ca_ES",
};

/* Canonical + hreflang alternates for a locale-neutral path
   ("/", "/work", "/work/nexen", ...). English lives at the root. */
export function alternatesFor(lang: Lang, path: string) {
  return {
    canonical: `${BASE}${localePath(lang, path)}`,
    languages: {
      en: `${BASE}${localePath("en", path)}`,
      es: `${BASE}${localePath("es", path)}`,
      ca: `${BASE}${localePath("ca", path)}`,
      "x-default": `${BASE}${localePath("en", path)}`,
    },
  };
}

export function pageMetadata(
  lang: Lang,
  page: "home" | "work" | "about" | "contact",
  path: string
): Metadata {
  const { title, description } = pageMeta[lang][page];
  const url = `${BASE}${localePath(lang, path)}`;
  return {
    title,
    description,
    alternates: alternatesFor(lang, path),
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "Marc López portfolio",
      locale: OG_LOCALE[lang],
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      images: [OG_IMAGE.url],
      title,
      description,
    },
  };
}

export function projectMetadata(lang: Lang, id: string): Metadata {
  const work = works.find((item) => item.id === id);
  if (!work) {
    return {
      title: "Project not found | Marc López portfolio",
      robots: { index: false, follow: true },
    };
  }
  const text = projectText[work.id]?.[lang];
  const title = `${text?.title ?? work.title} | Marc López portfolio`;
  const description = text?.summary ?? work.summary;
  const path = `/work/${work.id}`;
  const url = `${BASE}${localePath(lang, path)}`;
  return {
    title,
    description,
    alternates: alternatesFor(lang, path),
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "Marc López portfolio",
      locale: OG_LOCALE[lang],
      type: "article",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      images: [OG_IMAGE.url],
      title,
      description,
    },
  };
}
