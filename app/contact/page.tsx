import type { Metadata } from "next";

import ContactPage from "./ContactPage";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Contact | Marc López portfolio",
  description: "Contact Marc López Soler, Product Engineer (Full-Stack) based in Barcelona.",
  alternates: { canonical: "https://marclopez.xyz/contact" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Contact | Marc López portfolio",
    description: "Contact Marc López Soler, Product Engineer (Full-Stack) based in Barcelona.",
    url: "https://marclopez.xyz/contact",
    siteName: "Marc López portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact | Marc López portfolio",
    description: "Contact Marc López Soler, Product Engineer (Full-Stack) based in Barcelona.",
  },
};

export default function Page() {
  return <ContactPage />;
}
