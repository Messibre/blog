import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// `/md/` is the internal markdown route; the public `.md` URLs are rewritten to it.
const disallow = ["/api/", "/md/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      // AI crawlers are explicitly welcomed so the writing can be cited and surfaced
      // in AI answers. Remove or restrict these entries to opt out of AI training/retrieval.
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "ClaudeBot",
          "Claude-Web",
          "Claude-User",
          "Claude-SearchBot",
          "anthropic-ai",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
          "Bytespider",
          "Amazonbot",
          "cohere-ai",
          "Meta-ExternalAgent",
          "MistralAI-User",
          "DuckAssistBot",
        ],
        allow: "/",
        disallow,
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
