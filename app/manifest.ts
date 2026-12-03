import type { MetadataRoute } from "next"
import { SITE_NAME } from "@/lib/seo/site-config"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Engineering Tomorrow. Together.`,
    short_name: "Wolvexis",
    description:
      "Independent software engineering company delivering enterprise point-of-sale systems, scalable cloud architectures, custom digital platforms, and structured engineering internships.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0B1F44",
    icons: [
      {
        src: "/wolvexis-favicon-navy-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/company-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  }
}
