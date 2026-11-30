"use client"

import React, { useRef, useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote, Sparkles, CheckCircle2 } from "lucide-react"

interface TeamCardData {
  id: string
  tag: string
  title: string
  message: string
  name: string
  role: string
  team: string
  avatarInitials: string
  avatarBg: string
}

const TEAM_STORIES: TeamCardData[] = [
  {
    id: "quote-1",
    tag: "Core Engineering",
    title: "Zero Toy Projects: Real Production From Day One",
    message:
      "Within my third week, my pull request for the OmniRetail POS offline transaction sync worker went through rigorous architecture reviews and was deployed to staging. You learn faster here because your code actually serves enterprise end-users.",
    name: "Ayush Sharma",
    role: "Full-Stack Engineer",
    team: "Core Platform",
    avatarInitials: "AS",
    avatarBg: "from-[#0B1F44] to-[#1E3A8A]",
  },
  {
    id: "quote-2",
    tag: "Design Systems",
    title: "Deterministic UX & Production Design Tokens",
    message:
      "Design here isn't just about static Figma mockups; it's about deterministic UX. We maintain production-grade design tokens and React component libraries that directly drive high-velocity retail checkouts without design drift.",
    name: "Priya Verma",
    role: "Product Designer & UI Engineer",
    team: "Design Systems",
    avatarInitials: "PV",
    avatarBg: "from-[#5227FF] to-[#7C3AED]",
  },
  {
    id: "quote-3",
    tag: "Cloud & APIs",
    title: "Radical Clarity & Sub-50ms Latency Focus",
    message:
      "What I respect most is the culture of zero hype and radical clarity. Every standup is focused on eliminating latency, optimizing database indexes, and writing clean, strictly typed APIs with comprehensive integration tests.",
    name: "Rohan Mehta",
    role: "Backend Platform Engineer",
    team: "Infrastructure",
    avatarInitials: "RM",
    avatarBg: "from-[#065F46] to-[#047857]",
  },
  {
    id: "quote-4",
    tag: "Mentorship Track",
    title: "Mentorship That Truly Shifted My Trajectory",
    message:
      "The code review standards were intense in the best possible way. Every pull request received constructive feedback on state modeling, TypeScript safety, and accessibility. Walking away with real Git commits and a verified certificate was invaluable.",
    name: "Simran Kaur",
    role: "Frontend Developer (Ex-Intern)",
    team: "Web Engineering",
    avatarInitials: "SK",
    avatarBg: "from-[#9D174D] to-[#BE185D]",
  },
  {
    id: "quote-5",
    tag: "Next.js Core",
    title: "Server Actions & Zero-Bundle Overhead",
    message:
      "Working on Next.js 16 with Turbopack and React 19 server components gave me deep perspective on modern frontend pipelines. Senior leads encourage you to understand internals rather than blindly copy snippets.",
    name: "Devendra Patel",
    role: "Next.js Developer Intern",
    team: "Applications Track",
    avatarInitials: "DP",
    avatarBg: "from-[#1E3A8A] to-[#2563EB]",
  },
  {
    id: "quote-6",
    tag: "Full-Stack MERN",
    title: "Disciplined Git Pull Requests & Clean Code",
    message:
      "At Wolvexis, there is zero tolerance for loose 'any' typing or sloppy commits. You learn Git rebase workflows, schema validations, and automated CI tests that give you authentic confidence when interviewing anywhere.",
    name: "Neha Joshi",
    role: "MERN Stack Intern",
    team: "Cloud Solutions",
    avatarInitials: "NJ",
    avatarBg: "from-[#4338CA] to-[#6366F1]",
  },
]

export function TeamQuotesSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScrollability = () => {
    if (!scrollContainerRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
    setCanScrollLeft(scrollLeft > 10)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
  }

  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el) return
    checkScrollability()
    el.addEventListener("scroll", checkScrollability)
    window.addEventListener("resize", checkScrollability)
    return () => {
      el.removeEventListener("scroll", checkScrollability)
      window.removeEventListener("resize", checkScrollability)
    }
  }, [])

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return
    const scrollAmount = direction === "left" ? -360 : 360
    scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
  }

  return (
    <section className="py-20 lg:py-24 bg-[#F8F9FA] border-b border-[#E2E6EB] relative overflow-hidden">
      <div className="site-container">
        {/* Section Header with Left/Right Controls on Top */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E6EB] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#5227FF]" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0B1F44]">
                Life at Wolvexis
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B] tracking-tight">
              Our team says it best.
            </h2>

            <p className="text-[#5A626A] text-sm sm:text-base leading-relaxed font-light">
              Authentic perspectives from engineers, interns, and technical mentors building production systems,
              mastering architecture patterns, and shipping code with autonomy.
            </p>
          </div>

          {/* Slider Arrow Controls */}
          <div className="flex items-center gap-2 shrink-0 self-start md:self-end">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              className={`w-10 h-10 rounded-full border border-[#E2E6EB] bg-white flex items-center justify-center text-[#0B1F44] transition-all shadow-2xs ${
                canScrollLeft
                  ? "hover:bg-[#5227FF] hover:text-white hover:border-[#5227FF] cursor-pointer"
                  : "opacity-40 cursor-not-allowed"
              }`}
              aria-label="Scroll team stories left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              disabled={!canScrollRight}
              className={`w-10 h-10 rounded-full border border-[#E2E6EB] bg-white flex items-center justify-center text-[#0B1F44] transition-all shadow-2xs ${
                canScrollRight
                  ? "hover:bg-[#5227FF] hover:text-white hover:border-[#5227FF] cursor-pointer"
                  : "opacity-40 cursor-not-allowed"
              }`}
              aria-label="Scroll team stories right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Slider Horizontal Track */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto no-scrollbar pb-6 pt-2 snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
          tabIndex={0}
          aria-label="Team stories slider"
        >
          {TEAM_STORIES.map((item) => (
            <div
              key={item.id}
              className="w-[85vw] max-w-[320px] sm:w-[340px] md:w-[360px] shrink-0 snap-start bg-white border border-[#E2E6EB] hover:border-[#5227FF]/40 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all duration-300 group"
            >
              <div className="space-y-4">
                {/* Tag & Quote Icon */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5227FF] bg-[#5227FF]/5 px-2.5 py-1 rounded-md">
                    {item.tag}
                  </span>
                  <Quote className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#5227FF] transition-colors" />
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-base sm:text-[17px] text-[#17191B] leading-snug group-hover:text-[#5227FF] transition-colors">
                  {item.title}
                </h3>

                {/* Message / Description */}
                <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed line-clamp-4 group-hover:line-clamp-none transition-all duration-200">
                  &ldquo;{item.message}&rdquo;
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-5 mt-5 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full bg-gradient-to-tr ${item.avatarBg} text-white flex items-center justify-center font-bold text-xs tracking-wider shrink-0 shadow-2xs`}
                  >
                    {item.avatarInitials}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-heading font-bold text-xs sm:text-[13px] text-[#17191B] truncate">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#64748B] truncate">{item.role}</p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-1 text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Hint */}
        <div className="mt-4 flex items-center justify-between text-xs text-[#717886] font-mono px-1">
          <span>&larr; Drag or swipe to explore all team perspectives &rarr;</span>
          <span className="text-[#5227FF] font-semibold">{TEAM_STORIES.length} Verified Stories</span>
        </div>
      </div>
    </section>
  )
}

export default TeamQuotesSection
