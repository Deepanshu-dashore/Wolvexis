import type { Metadata } from "next"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Verify Internship & Training Certificate",
  description:
    "Verify the authenticity of internship and training credentials issued by Wolvexis Technologies using the official Certificate Verification Portal.",
  alternates: {
    canonical: `${SITE_URL}/verify-certificate`,
  },
  openGraph: {
    title: "Certificate Verification Portal | Wolvexis Technologies",
    description:
      "Official cryptographic and registry verification for Wolvexis Technologies internship and engineering training certificates.",
    url: `${SITE_URL}/verify-certificate`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Wolvexis Technologies Certificate Verification Portal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Verify Certificate — Wolvexis Technologies",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function VerifyCertificateLayout({ children }: { children: React.ReactNode }) {
  return children
}
