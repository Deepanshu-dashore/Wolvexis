import type { MetadataRoute } from "next"
import { PROJECTS, INSIGHTS } from "@/lib/data/site-content"
import { CAREER_ROLES } from "@/lib/data/careers-content"
import { SITE_URL } from "@/lib/seo/site-config"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  // Core static marketing, company, and legal pages (verified existing routes)
  const staticRoutes = [
    "",
    "/about",
    "/what-we-do",
    "/industries",
    "/projects",
    "/how-we-work",
    "/insights",
    "/careers",
    "/careers/apply",
    "/careers/status",
    "/contact",
    "/verify-certificate",
    "/privacy",
    "/terms",
    "/disclaimer",
    "/copyright",
    "/cookie-policy",
    "/internship-policy",
    "/certificate-policy",
    "/code-of-conduct",
    "/grievance",
    "/refund-policy",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: (route === "" || route === "/careers" || route === "/projects" ? "daily" : "weekly") as
      | "daily"
      | "weekly"
      | "monthly",
    priority:
      route === ""
        ? 1.0
        : route === "/projects" || route === "/what-we-do" || route === "/careers"
          ? 0.9
          : route === "/about" || route === "/industries" || route === "/insights" || route === "/contact"
            ? 0.85
            : 0.7,
  }))

  // Dynamic flagship project case studies
  const projectRoutes = PROJECTS.map((p) => ({
    url: `${SITE_URL}/projects/${p.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }))

  // Dynamic technical insight articles
  const insightRoutes = INSIGHTS.map((insight) => ({
    url: `${SITE_URL}/insights/${insight.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  // Dynamic career & internship tracks
  const careerRoutes = CAREER_ROLES.map((r) => ({
    url: `${SITE_URL}/careers/${r.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  return [...staticRoutes, ...projectRoutes, ...insightRoutes, ...careerRoutes]
}
