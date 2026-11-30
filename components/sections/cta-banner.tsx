import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { DriftWall } from "@/components/ui/drift-wall"
import { StarBorder } from "@/components/ui/star-border"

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
    <section className="relative overflow-hidden bg-[#050b17] text-white py-24 lg:py-36 min-h-[580px] flex items-center">
      {/* Drift Wall 3D Background - clearly visible and interactive */}
      <div className="absolute inset-0 z-0 pointer-events-auto opacity-75 hover:opacity-95 transition-opacity duration-700">
        <DriftWall
          columns={6}
          tileWidth={230}
          tileHeight={145}
          gap={20}
          tilt={16}
          turn={-10}
          roll={-2}
          speed={40}
          depth={100}
          perspective={1200}
          fade={0.3}
          dim={0.8}
          grayscale={false}
          overlayColor="#050b17"
        />
      </div>

      {/* Subtle directional vignette for text legibility without burying the tiles */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#050b17]/95 via-[#050b17]/70 to-transparent sm:w-3/4"
        aria-hidden="true"
      />

      <div className="site-container relative z-10 w-full">
        <div className="max-w-3xl space-y-6">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF6A]">
            Partner with Wolvexis Technologies
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-heading leading-[1.15] text-white drop-shadow-md">
            {headline}
          </h2>
          <p className="text-white/85 text-lg sm:text-xl font-light leading-relaxed max-w-2xl drop-shadow-sm">
            {subline}
          </p>
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <StarBorder
              href={href}
              color="#EF476F"
              trailColor="#D4AF6A"
              duration={3.5}
              stars={2}
              thickness={1.5}
              radius={9999}
              glow={0.8}
              sparkle
              backgroundColor="#EF476F"
              textColor="#ffffff"
              borderColor="rgba(255, 255, 255, 0.25)"
              className="text-xs font-bold tracking-wider uppercase shadow-lg hover:shadow-coral/30"
            >
              <span>{buttonText}</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </StarBorder>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 transition-all duration-200 backdrop-blur-xs"
            >
              <span>View Case Studies</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
