import { Plus_Jakarta_Sans, Inter, Geist_Mono } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { IntroOverlay } from "@/components/ui/intro-overlay"
import { ServiceOfferModal } from "@/components/ui/service-offer-modal"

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
  metadataBase: new URL("https://wolvexistechnologies.com"),
  title: {
    template: "%s | Wolvexis Technologies",
    default: "Wolvexis Technologies — Engineering Tomorrow. Together.",
  },
  description:
    "An independent technology company delivering innovative software solutions, scalable systems, and professional development programs.",
  keywords: [
    "Wolvexis Technologies",
    "Enterprise Software",
    "Digital Engineering",
    "Cloud Architecture",
    "Scalable Systems",
    "Professional Development",
  ],
  authors: [{ name: "Wolvexis Technologies" }],
  icons: {
    icon: "/Comapny logo/10_symbol_transparent.png",
    shortcut: "/Comapny logo/10_symbol_transparent.png",
    apple: "/Comapny logo/10_symbol_transparent.png",
  },
  openGraph: {
    title: "Wolvexis Technologies — Engineering Tomorrow. Together.",
    description:
      "An independent technology company delivering innovative software solutions, scalable systems, and professional development programs.",
    type: "website",
    images: [
      {
        url: "/Comapny logo/01_primary_horizontal_transparent.png",
        width: 1200,
        height: 327,
        alt: "Wolvexis Technologies",
      },
    ],
  },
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
