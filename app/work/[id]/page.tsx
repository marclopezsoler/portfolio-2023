import type { Metadata } from "next";

import works from "@/app/_data/data";

import WorkDetailPage from "./WorkDetailPage";

export const dynamic = "force-static";

interface PageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return works.map((work) => ({ id: work.id }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const work = works.find((item) => item.id === params.id);

  if (!work) {
    return {
      title: "Project not found | Marc López portfolio",
      robots: { index: false, follow: true },
    };
  }

  const title = `${work.title} | Marc López portfolio`;
  const url = `https://marclopez.xyz/work/${work.id}`;

  return {
    title,
    description: work.summary,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description: work.summary,
      url,
      siteName: "Marc López portfolio",
      locale: "en_US",
      type: "article",
      images: [{ url: "https://marclopez.xyz/og.svg", width: 1200, height: 630, alt: "Marc López, Product Engineer (Full-Stack) in Barcelona" }],
    },
    twitter: {
      card: "summary_large_image",
      images: ["https://marclopez.xyz/og.svg"],
      title,
      description: work.summary,
    },
  };
}

export default function Page({ params }: PageProps) {
  return <WorkDetailPage params={params} />;
}
