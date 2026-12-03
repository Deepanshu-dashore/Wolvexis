import type { Metadata } from "next"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Apply for Careers & Internships",
  description:
    "Submit your application for software engineering roles and mentored developer internships at Wolvexis Technologies.",
  alternates: {
    canonical: `${SITE_URL}/careers/apply`,
  },
  openGraph: {
    title: "Apply to Wolvexis Technologies — Careers & Internships",
    description:
      "Online application portal for full-time engineering positions and student mentorship internships at Wolvexis Technologies.",
    url: `${SITE_URL}/careers/apply`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Apply to Wolvexis Technologies Careers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apply — Wolvexis Technologies Careers",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function CareersApplyLayout({ children }: { children: React.ReactNode }) {
  return children
}
