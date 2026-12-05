import type { Metadata } from "next"
import { SITE_URL, buildSocialMetadata } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Verify Internship & Training Certificate",
  description:
    "Verify the authenticity of internship and training credentials issued by Wolvexis Technologies using the official Certificate Verification Portal.",
  alternates: {
    canonical: `${SITE_URL}/verify-certificate`,
  },
  ...buildSocialMetadata({
    title: "Certificate Verification Portal | Wolvexis Technologies",
    description:
      "Official cryptographic and registry verification for Wolvexis Technologies internship and engineering training certificates.",
    path: "/verify-certificate",
    imageAlt: "Wolvexis Technologies Certificate Verification Portal",
    twitterTitle: "Verify Certificate — Wolvexis Technologies",
  }),
}

export default function VerifyCertificateLayout({ children }: { children: React.ReactNode }) {
  return children
}
