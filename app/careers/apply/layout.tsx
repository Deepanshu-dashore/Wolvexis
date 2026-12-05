import type { Metadata } from "next"
import { SITE_URL, buildSocialMetadata } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Apply for Careers & Internships",
  description:
    "Submit your application for software engineering roles and mentored developer internships at Wolvexis Technologies.",
  alternates: {
    canonical: `${SITE_URL}/careers/apply`,
  },
  ...buildSocialMetadata({
    title: "Apply to Wolvexis Technologies — Careers & Internships",
    description:
      "Online application portal for full-time engineering positions and student mentorship internships at Wolvexis Technologies.",
    path: "/careers/apply",
    imageAlt: "Apply to Wolvexis Technologies Careers",
    twitterTitle: "Apply — Wolvexis Technologies Careers",
  }),
}

export default function CareersApplyLayout({ children }: { children: React.ReactNode }) {
  return children
}
