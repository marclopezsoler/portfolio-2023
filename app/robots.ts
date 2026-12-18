import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Search engines and AI crawlers are explicitly welcome to index this site.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "meta-externalfetcher",
  "Amazonbot",
  "cohere-ai",
  "Bytespider",
  "DuckAssistBot",
  "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: aiCrawlers,
        allow: "/",
      },
    ],
    sitemap: "https://marclopez.xyz/sitemap.xml",
    host: "https://marclopez.xyz",
  };
}
