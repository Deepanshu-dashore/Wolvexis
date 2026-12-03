import type { Metadata } from "next"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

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
  openGraph: {
    title: "Application Status Tracker | Wolvexis Technologies",
    description: "Real-time candidate application status tracker for Wolvexis Technologies.",
    url: `${SITE_URL}/careers/status`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Wolvexis Technologies Application Status" }],
  },
}

export default function CareersStatusLayout({ children }: { children: React.ReactNode }) {
  return children
}
