import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo/site-config"

export default function robots(): MetadataRoute.Robots {
  const disallowed = ["/admin/", "/api/admin/"]

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowed,
      },
      // Major Search Engines
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "Googlebot-Image",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: disallowed,
      },
      // AI Search & LLM Crawlers
      {
        userAgent: "GPTBot",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "Claude-Web",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "anthropic-ai",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "Applebot-Extended",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "DuckAssistBot",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "Meta-ExternalAgent",
        allow: "/",
        disallow: disallowed,
      },
      {
        userAgent: "CCBot",
        allow: "/",
        disallow: disallowed,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
