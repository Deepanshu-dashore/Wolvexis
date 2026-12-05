import type { Metadata } from "next"
import { SITE_URL, buildSocialMetadata } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Track Application Status",
  description:
    "Check the real-time review status of your Wolvexis Technologies career or internship application using your Reference ID.",
  alternates: {
    canonical: `${SITE_URL}/careers/status`,
  },
  robots: {
    index: false,
    follow: true,
  },
  ...buildSocialMetadata({
    title: "Application Status Tracker | Wolvexis Technologies",
    description: "Real-time candidate application status tracker for Wolvexis Technologies.",
    path: "/careers/status",
    imageAlt: "Wolvexis Technologies Application Status",
  }),
}

export default function CareersStatusLayout({ children }: { children: React.ReactNode }) {
  return children
}
