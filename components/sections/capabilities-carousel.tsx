"use client"

import { useRef } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react"
import { SERVICES } from "@/lib/data/site-content"
import { CapabilityCard } from "@/components/cards/capability-card"

export function CapabilitiesCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return
    const cardWidth = 380
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth
    scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
  }

  return (
    <div className="relative">
      {/* Controls Bar */}
      <div className="flex items-center justify-between mb-8">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#5A626A]">
          Core Disciplines ({SERVICES.length})
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleScroll("left")}
            className="w-10 h-10 border border-[#E2E6EB] bg-white hover:bg-[#F5F7FA] flex items-center justify-center text-[#0B1F44] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => handleScroll("right")}
            className="w-10 h-10 border border-[#E2E6EB] bg-white hover:bg-[#F5F7FA] flex items-center justify-center text-[#0B1F44] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-6 pt-2 snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
        tabIndex={0}
        aria-label="Capabilities carousel"
      >
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="w-[82vw] max-w-[320px] sm:w-[360px] lg:w-[390px] shrink-0 snap-start"
          >
            <CapabilityCard service={service} />
          </div>
        ))}
      </div>

      {/* Bottom link to full capabilities */}
      <div className="mt-8 pt-6 border-t border-[#E2E6EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
        <span className="text-[#5A626A] text-xs">
          Explore all enterprise services and architectural engagement models
        </span>
        <Link
          href="/what-we-do"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-[#0B1F44] hover:text-[#2563EB] transition-colors shrink-0"
        >
          <span>All Capabilities Details</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
        </Link>
      </div>
    </div>
  )
}
