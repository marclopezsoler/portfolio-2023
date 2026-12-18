import type { Metadata } from "next";

import HomePage from "./HomePage";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Marc López, Product Engineer (Full-Stack) in Barcelona",
  description: "Portfolio of Marc López Soler, a Product Engineer in Barcelona building SaaS, AI assistants and mobile products with TypeScript, React, React Native, Node.js and NestJS.",
  alternates: { canonical: "https://marclopez.xyz/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Marc López, Product Engineer (Full-Stack) in Barcelona",
    description: "Portfolio of Marc López Soler, a Product Engineer in Barcelona building SaaS, AI assistants and mobile products with TypeScript, React, React Native, Node.js and NestJS.",
    url: "https://marclopez.xyz/",
    siteName: "Marc López portfolio",
    locale: "en_US",
    type: "website",
    images: [{ url: "https://marclopez.xyz/og.svg", width: 1200, height: 630, alt: "Marc López, Product Engineer (Full-Stack) in Barcelona" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://marclopez.xyz/og.svg"],
    title: "Marc López, Product Engineer (Full-Stack) in Barcelona",
    description: "Portfolio of Marc López Soler, a Product Engineer in Barcelona building SaaS, AI assistants and mobile products with TypeScript, React, React Native, Node.js and NestJS.",
  },
};

export default function Page() {
  return <HomePage />;
}
