import type { Metadata } from "next"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore enterprise software, e-commerce platforms, SaaS dashboards, and community applications engineered by Wolvexis Technologies including Sanatan Parivaar, Arpanam, VyaparHub, and Krishik.",
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
  openGraph: {
    title: "Projects & Case Studies | Wolvexis Technologies",
    description:
      "Production software engineering case studies spanning enterprise commerce, education portals, agritech platforms, and community ecosystems.",
    url: `${SITE_URL}/projects`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Wolvexis Technologies Case Studies & Projects" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects & Case Studies — Wolvexis Technologies",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children
}
