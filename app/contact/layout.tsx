import type { Metadata } from "next"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Contact Us — Discuss Your Software Project",
  description:
    "Connect with Wolvexis Technologies for enterprise software development, digital transformation, cloud architecture, or strategic technical advisory in Indore and globally.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Wolvexis Technologies — Start an Engineering Conversation",
    description:
      "Reach our engineering and executive team to scope enterprise software systems, web applications, or cloud modernization projects.",
    url: `${SITE_URL}/contact`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Contact Wolvexis Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Wolvexis Technologies",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
