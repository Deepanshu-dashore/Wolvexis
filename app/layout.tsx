import { Plus_Jakarta_Sans, Inter, Geist_Mono } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { IntroOverlay } from "@/components/ui/intro-overlay"
import { ServiceOfferModal } from "@/components/ui/service-offer-modal"
import { JsonLd } from "@/components/seo/json-ld"
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Wolvexis Technologies",
    default: "Wolvexis Technologies — Engineering Tomorrow. Together.",
  },
  description:
    "Wolvexis Technologies is an independent software engineering company delivering enterprise point-of-sale systems, scalable cloud architectures, custom digital platforms, and disciplined engineering internship programs.",
  applicationName: SITE_NAME,
  keywords: [
    "Wolvexis Technologies",
    "Wolvexis",
    "Software Engineering Company",
    "Custom Software Development Indore",
    "Enterprise Software Solutions",
    "Point of Sale Systems",
    "OmniRetail POS",
    "AeroLib Facility Suite",
    "AgriDirect Commerce",
    "HeritageConnect Digital Archive",
    "Cloud Architecture & DevOps",
    "Next.js Development Company",
    "React 19 Development",
    "Full-Stack TypeScript Engineering",
    "Software Engineering Internships Indore",
    "UI UX Designer Internship",
    "Frontend Developer Internship",
    "MERN Stack Developer Internship",
    "Next.js Developer Internship",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Wolvexis Technologies — Engineering Tomorrow. Together.",
    description:
      "Independent software engineering company delivering enterprise point-of-sale systems, scalable cloud platforms, and practical engineering mentorship.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        secureUrl: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Wolvexis Technologies — Engineering Tomorrow. Together.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wolvexis Technologies — Engineering Tomorrow. Together.",
    description:
      "Independent software engineering company delivering enterprise point-of-sale systems, scalable cloud platforms, and practical engineering mentorship.",
    site: "@WolvexisTech",
    creator: "@WolvexisTech",
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/wolvexis-favicon-navy-512.png", type: "image/png", sizes: "512x512" },
      { url: "/company-logo.png", type: "image/png" },
    ],
    shortcut: "/wolvexis-favicon-navy-512.png",
    apple: "/wolvexis-favicon-navy-512.png",
  },
  manifest: "/manifest.webmanifest",
  other: {
    "whatsapp:title": "Wolvexis Technologies — Engineering Tomorrow. Together.",
    "whatsapp:description":
      "Independent software engineering company delivering enterprise point-of-sale systems, scalable cloud architectures, and practical engineering mentorship.",
    "whatsapp:image": DEFAULT_OG_IMAGE,
  },
  category: "technology",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased selection:bg-[#EF476F]/20 selection:text-[#0B1F44]",
        fontMono.variable,
        inter.variable,
        plusJakartaSans.variable
      )}
    >
      <body className="min-h-screen bg-white text-[#17191B] font-sans flex flex-col">
        <JsonLd />
        <ThemeProvider>
          <IntroOverlay />
          <ServiceOfferModal />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
