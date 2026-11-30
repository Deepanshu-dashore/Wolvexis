import type { MetadataRoute } from "next"
import { PROJECTS } from "@/lib/data/site-content"
import { CAREER_ROLES } from "@/lib/data/careers-content"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://wolvexistechnologies.cloud"
  const now = new Date()

  // Core static marketing and company pages
  const staticRoutes = [
    "",
    "/about",
    "/what-we-do",
    "/solutions",
    "/projects",
    "/careers",
    "/careers/apply",
    "/careers/status",
    "/contact",
    "/verify-certificate",
    "/insights",
    "/how-we-work",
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
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: (route === "" || route === "/careers" || route === "/projects" ? "daily" : "weekly") as
      | "daily"
      | "weekly"
      | "monthly",
    priority: route === "" ? 1.0 : route === "/projects" || route === "/careers" ? 0.9 : 0.8,
  }))

  // Dynamic project pages
  const projectRoutes = PROJECTS.map((p) => ({
    url: `${baseUrl}/projects/${p.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }))

  // Dynamic career role pages
  const careerRoutes = CAREER_ROLES.map((r) => ({
    url: `${baseUrl}/careers/${r.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  return [...staticRoutes, ...projectRoutes, ...careerRoutes]
}
