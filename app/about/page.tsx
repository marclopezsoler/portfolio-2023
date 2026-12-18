import type { Metadata } from "next";

import AboutPage from "./AboutPage";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About | Marc López portfolio",
  description: "About Marc López Soler, Product Engineer in Barcelona. Multimedia and design background, full-stack development, applied AI, chatbots and voice agents, SaaS and mobile products.",
  alternates: { canonical: "https://marclopez.xyz/about" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "About | Marc López portfolio",
    description: "About Marc López Soler, Product Engineer in Barcelona. Multimedia and design background, full-stack development, applied AI, chatbots and voice agents, SaaS and mobile products.",
    url: "https://marclopez.xyz/about",
    siteName: "Marc López portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About | Marc López portfolio",
    description: "About Marc López Soler, Product Engineer in Barcelona. Multimedia and design background, full-stack development, applied AI, chatbots and voice agents, SaaS and mobile products.",
  },
};

export default function Page() {
  return <AboutPage />;
}
