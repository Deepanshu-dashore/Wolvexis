import type { Metadata } from "next"
import { SITE_URL, buildSocialMetadata } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Contact Us — Discuss Your Software Project",
  description:
    "Connect with Wolvexis Technologies for enterprise software development, digital transformation, cloud architecture, or strategic technical advisory in Indore and globally.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  ...buildSocialMetadata({
    title: "Contact Wolvexis Technologies — Start an Engineering Conversation",
    description:
      "Reach our engineering and executive team to scope enterprise software systems, web applications, or cloud modernization projects.",
    path: "/contact",
    imageAlt: "Contact Wolvexis Technologies",
    twitterTitle: "Contact Wolvexis Technologies",
  }),
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
