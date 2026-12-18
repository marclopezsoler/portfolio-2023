"use client";

import Script from "next/script";

import { isMobile } from "react-device-detect";

import CommandPalette from "./components/CommandPalette";
import Cursor from "./components/Cursor";
import Footer from "./components/Footer";
import Header from "./components/Header";
import LanguageThemeProvider from "./components/LanguageThemeProvider";
import GlossBackground from "./components/GlossBackground";
import { METAL_THEME_ENABLED } from "./components/theme";
import Popup from "./components/Popup";

import "./globals.scss";

interface RootLayoutProps {
  children: React.ReactNode;
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://marclopez.xyz/#person",
      name: "Marc López Soler",
      alternateName: "Marc López",
      url: "https://marclopez.xyz/",
      jobTitle: "Product Engineer (Full-Stack)",
      description:
        "Product Engineer based in Barcelona building SaaS, AI assistants and mobile products with TypeScript, React, React Native, Node.js and NestJS.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Barcelona",
        addressCountry: "ES",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "CITM, Universitat Politècnica de Catalunya",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "UPC School",
        },
      ],
      knowsLanguage: ["es", "ca", "en", "fr"],
      image: "https://marclopez.xyz/icon.svg",
      email: "marcls.arbucies@gmail.com",
      worksFor: { "@type": "Organization", name: "Polaris Technologies" },
      knowsAbout: [
        "TypeScript",
        "React",
        "React Native",
        "Node.js",
        "NestJS",
        "PostgreSQL",
        "Applied AI",
        "Retrieval-augmented generation",
        "AI chatbots and voice agents",
        "SaaS product development",
      ],
      sameAs: [
        "https://www.linkedin.com/in/marclopezsoler/",
        "https://github.com/marclopezsoler",
        "https://www.instagram.com/lopezsmarc/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://marclopez.xyz/#website",
      url: "https://marclopez.xyz/",
      name: "Marc López portfolio",
      inLanguage: "en",
      author: { "@id": "https://marclopez.xyz/#person" },
    },
  ],
};

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="en" className="main" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#000" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var q=new URLSearchParams(location.search).get('theme');var t=(q==='dark'||q==='light'||q==='metal')?q:localStorage.getItem('ml-theme');if(t==='metal'&&!${METAL_THEME_ENABLED}&&q!=='metal')t='dark';if(t==='light'||t==='dark'||t==='metal'){document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='light'?'#fff':t==='metal'?'#0b0b10':'#000');}var p=location.pathname;document.documentElement.lang=(p==='/es'||p.indexOf('/es/')===0)?'es':(p==='/ca'||p.indexOf('/ca/')===0)?'ca':'en';}catch(e){}`,
          }}
        />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Syne:wght@500;600;800&family=Inter:wght@200;300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap"
        />
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-CYPLVVSN8B"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-CYPLVVSN8B');
        `}
        </Script>
      </head>

      <body>
        <LanguageThemeProvider>
          <section className="content">
            <div className="frame_matte frame_matte_top" aria-hidden="true" />
            <div className="frame_matte frame_matte_bottom" aria-hidden="true" />
            <div className="frame_matte frame_matte_left" aria-hidden="true" />
            <div className="frame_matte frame_matte_right" aria-hidden="true" />
            <GlossBackground />
            <Header />
            <CommandPalette />
            {isMobile ? <Popup /> : <Cursor />}
            <div className="main">{children}</div>
            <Footer />
          </section>
        </LanguageThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
