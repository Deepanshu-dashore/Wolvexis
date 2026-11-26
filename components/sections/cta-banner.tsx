import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

interface CtaBannerProps {
  headline?: string
  subline?: string
  buttonText?: string
  href?: string
}

export function CtaBanner({
  headline = "Have a challenge worth solving?",
  subline = "Let's discuss how thoughtful engineering, scalable systems, and practical technology can move your business forward.",
  buttonText = "Start a Conversation",
  href = "/contact",
}: CtaBannerProps) {
  return (
    <section className="bg-[#0B1F44] text-white py-20 lg:py-28 relative overflow-hidden">
      {/* Subtle geometric pattern background */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px]"
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        <div className="max-w-3xl space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF6A]">
            Partner with Wolvexis Technologies
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-heading leading-[1.15]">
            {headline}
          </h2>
          <p className="text-white/85 text-lg sm:text-xl font-light leading-relaxed max-w-2xl">
            {subline}
          </p>
          <div className="pt-4">
            <Link
              href={href}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#EF476F] hover:bg-[#E3355F] text-white text-xs font-bold tracking-wider uppercase transition-all duration-200 shadow-sm hover:translate-y-[-2px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            >
              <span>{buttonText}</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
