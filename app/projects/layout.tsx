import type { Metadata } from "next"
import { SITE_URL, buildSocialMetadata } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore enterprise software, e-commerce platforms, SaaS dashboards, and community applications engineered by Wolvexis Technologies including Sanatan Parivaar, Arpanam, VyaparHub, and Krishik.",
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
  ...buildSocialMetadata({
    title: "Projects & Case Studies | Wolvexis Technologies",
    description:
      "Production software engineering case studies spanning enterprise commerce, education portals, agritech platforms, and community ecosystems.",
    path: "/projects",
    imageAlt: "Wolvexis Technologies Case Studies & Projects",
    twitterTitle: "Projects & Case Studies — Wolvexis Technologies",
  }),
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children
}
