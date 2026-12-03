"use client"

import { useRef, useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import teamMembers from "@/lib/data/team-members.json"
import { SectionBadge } from "@/components/ui/section-badge"

type CooliconName =
  | "user-lock-corner-duocolor"
  | "user-lock-corner-bulk-sharp"
  | "user-phone-corner-duotone-round"
  | "user-edit-corner-bulk-sharp"

interface TeamMember {
  id: string
  name: string
  designation: string
  category: string
  initials: string
  icon: string
  description: string
}

const members: TeamMember[] = teamMembers

function ProfilePlaceholderIcon({
  icon,
  className = "w-11 h-11",
}: {
  icon: string
  className?: string
}) {
  switch (icon as CooliconName) {
    case "user-lock-corner-duocolor":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          >
            <path
              strokeOpacity=".4"
              d="M13 17a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1Zm2-1v-1a2 2 0 1 1 4 0v1"
            />
            <path d="M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 6-6" />
          </g>
        </svg>
      )

    case "user-lock-corner-bulk-sharp":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g fill="currentColor">
            <path
              fillOpacity=".4"
              d="M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m6 8v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1c0-1.862.731-3.636 2.05-4.95a6.9 6.9 0 0 1 2.225-1.499A6.9 6.9 0 0 1 9 14a1 1 0 0 1 1 1"
            />
            <path d="M21 15a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h1a3 3 0 1 1 6 0ZM2.55 18.275a7 7 0 0 1 1.5-2.225a7 7 0 0 1 2.225-1.5A6.9 6.9 0 0 1 9 14a1 1 0 0 1 0 2a4.97 4.97 0 0 0-3.536 1.464A4.97 4.97 0 0 0 4 21a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725M16 15h2a1 1 0 0 0-2 0" />
          </g>
        </svg>
      )

    case "user-phone-corner-duotone-round":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g fill="none">
            <path
              fill="currentColor"
              fillOpacity=".2"
              d="M5 7a4 4 0 1 1 8 0a4 4 0 0 1-8 0M3 21a6 6 0 0 1 6-6v6Z"
            />
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 6-6m8 1l-1-1h-1v1a5 5 0 0 0 5 5h1v-1l-1-1"
            />
          </g>
        </svg>
      )

    case "user-edit-corner-bulk-sharp":
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g fill="currentColor">
            <path
              fillOpacity=".4"
              d="M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m6 8v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1c0-1.862.731-3.636 2.05-4.95a6.9 6.9 0 0 1 2.225-1.499A6.9 6.9 0 0 1 9 14a1 1 0 0 1 1 1"
            />
            <path d="M12 18c0-.265.105-.52.293-.707l5-5a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-5 5A1 1 0 0 1 16 22h-3a1 1 0 0 1-1-1Zm-9.45.275a7 7 0 0 1 1.5-2.225a7 7 0 0 1 2.225-1.5A6.9 6.9 0 0 1 9 14a1 1 0 0 1 0 2a4.97 4.97 0 0 0-3.536 1.464A4.97 4.97 0 0 0 4 21a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725" />
          </g>
        </svg>
      )
  }
}

export function TeamMembersSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollButtons = () => {
    const el = scrollContainerRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 8)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }

  useEffect(() => {
    updateScrollButtons()
    window.addEventListener("resize", updateScrollButtons)
    return () => window.removeEventListener("resize", updateScrollButtons)
  }, [])

  const handleScroll = (direction: "left" | "right") => {
    const el = scrollContainerRef.current
    if (!el) return
    const cardStep = 344
    el.scrollBy({
      left: direction === "left" ? -cardStep : cardStep,
      behavior: "smooth",
    })
  }

  return (
    <section id="leadership" className="py-20 lg:py-32 bg-white border-b border-[#E2E6EB] scroll-mt-20">
      <div className="site-container">
        {/* Header & Carousel Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-4">
            <SectionBadge
              icon="users"
              label="Leadership & Team"
              tag="People Behind Wolvexis"
              variant="blue"
              size="sm"
            />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
              The people driving our vision and execution.
            </h2>
            <p className="text-[#5A626A] text-base font-light leading-relaxed">
              A dedicated team of founders, technical architects, mentors, and operational leaders committed to building dependable software and empowering talent.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-start md:self-end">
            <span className="text-xs font-mono text-[#64748B] mr-1">
              {members.length} Members
            </span>
            <button
              type="button"
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              className="w-10 h-10 rounded-full border border-[#E2E6EB] bg-white hover:bg-[#F5F7FA] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center text-[#0B1F44] transition-all shadow-2xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227FF]"
              aria-label="Previous team members"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              disabled={!canScrollRight}
              className="w-10 h-10 rounded-full border border-[#E2E6EB] bg-white hover:bg-[#F5F7FA] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center text-[#0B1F44] transition-all shadow-2xs cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227FF]"
              aria-label="Next team members"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Profile Cards Carousel Track */}
        <div
          ref={scrollContainerRef}
          onScroll={updateScrollButtons}
          className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar pb-6 pt-2 snap-x snap-mandatory scroll-smooth -mx-5 px-5 sm:mx-0 sm:px-0"
          tabIndex={0}
          aria-label="Company leadership and team carousel"
        >
          {members.map((member) => (
            <article
              key={member.id}
              className="group relative w-[80vw] max-w-[300px] sm:w-[320px] lg:w-[340px] shrink-0 snap-start bg-white border border-[#E2E6EB] rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_36px_-16px_rgba(11,31,68,0.12)] flex flex-col"
            >
              {/* Light Grey Profile Image Placeholder */}
              <div className="relative h-52 bg-gradient-to-b from-[#F1F3F5] to-[#E4E7EC] border-b border-[#E2E6EB] flex items-center justify-center overflow-hidden">
                {/* Subtle Grid Texture */}
                <div
                  className="absolute inset-0 opacity-35 pointer-events-none bg-[radial-gradient(#94A3B8_1px,transparent_1px)] [background-size:16px_16px]"
                  aria-hidden="true"
                />

                {/* Top Category Tag */}
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs border border-[#E2E6EB] text-[10px] font-mono uppercase tracking-wider text-[#475569] font-medium z-10">
                  {member.category}
                </span>

                {/* Subtle Initials Corner Chip */}
                <span className="absolute top-3.5 right-3.5 w-7 h-7 rounded-lg bg-[#0B1F44]/90 text-white text-[10px] font-heading font-bold flex items-center justify-center z-10 shadow-2xs">
                  {member.initials}
                </span>

                {/* Center Light-Grey Profile Icon Placeholder */}
                <div className="relative z-10 w-24 h-24 rounded-full bg-[#F8FAFC] border border-[#D5DCE4] shadow-xs flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]">
                  <ProfilePlaceholderIcon
                    icon={member.icon}
                    className="w-11 h-11 text-[#64748B]"
                  />
                </div>
              </div>

              {/* Profile Details */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-4 bg-white">
                <div className="space-y-2">
                  <h3 className="text-lg font-heading font-bold text-[#17191B] leading-snug">
                    {member.name}
                  </h3>

                  <p className="text-xs text-[#5A626A] leading-relaxed font-light">
                    {member.description}
                  </p>
                </div>

                {/* Role shown cleanly in card footer so it never crowds or hides the member's name */}
                <div className="pt-3.5 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">
                    Role
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#5227FF]/[0.08] border border-[#5227FF]/20 text-[#5227FF] text-[10.5px] font-semibold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5227FF]" />
                    <span>{member.designation}</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamMembersSection
