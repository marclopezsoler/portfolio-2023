import type { Metadata } from "next";

import WorkPage from "./WorkPage";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Work | Marc López portfolio",
  description: "Projects by Marc López Soler: NEXEN, citizen AI assistant, AI chat and voice agents, neuragest, notiflow, RAG and embeddings research, and health and services platforms.",
  alternates: { canonical: "https://marclopez.xyz/work" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Work | Marc López portfolio",
    description: "Projects by Marc López Soler: NEXEN, citizen AI assistant, AI chat and voice agents, neuragest, notiflow, RAG and embeddings research, and health and services platforms.",
    url: "https://marclopez.xyz/work",
    siteName: "Marc López portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Work | Marc López portfolio",
    description: "Projects by Marc López Soler: NEXEN, citizen AI assistant, AI chat and voice agents, neuragest, notiflow, RAG and embeddings research, and health and services platforms.",
  },
};

export default function Page() {
  return <WorkPage />;
}
