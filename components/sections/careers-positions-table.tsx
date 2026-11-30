"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import { Search, ChevronDown, ArrowUpRight, ArrowRight, Briefcase, GraduationCap, MapPin } from "lucide-react"

interface PositionItem {
  id: string
  title: string
  slug: string
  department: "Engineering" | "Design" | "Architecture"
  category: "internship" | "fulltime"
  jobType: string
  location: string
  workMode: "Remote" | "Hybrid" | "On-Site"
  summary: string
}

const ALL_POSITIONS: PositionItem[] = [
  // Full-time Roles
  {
    id: "pos-1",
    title: "Full-Stack Software Engineer",
    slug: "full-stack-software-engineer",
    department: "Engineering",
    category: "fulltime",
    jobType: "Full-Time Role",
    location: "Indore, India",
    workMode: "On-Site",
    summary: "Next.js 16, TypeScript, distributed event queues, and PostgreSQL optimization.",
  },
  {
    id: "pos-2",
    title: "Backend Systems Engineer",
    slug: "backend-systems-engineer",
    department: "Engineering",
    category: "fulltime",
    jobType: "Full-Time Role",
    location: "Indore / Remote, India",
    workMode: "Hybrid",
    summary: "Node.js runtime, high-concurrency REST/GraphQL APIs, Docker, and Redis caching.",
  },
  // Internship Mentorship Tracks
  {
    id: "pos-3",
    title: "UI/UX Designer Intern",
    slug: "ui-ux-designer-intern",
    department: "Design",
    category: "internship",
    jobType: "Internship (Unpaid Mentorship)",
    location: "Remote / Indore, India",
    workMode: "Remote",
    summary: "Figma design tokens, responsive component variants, user journeys, and WCAG accessibility.",
  },
  {
    id: "pos-4",
    title: "Frontend Developer Intern",
    slug: "frontend-developer-intern",
    department: "Engineering",
    category: "internship",
    jobType: "Internship (Unpaid Mentorship)",
    location: "Remote, India",
    workMode: "Remote",
    summary: "React 19, Redux Toolkit, TanStack Query, Tailwind CSS, and strict TypeScript types.",
  },
  {
    id: "pos-5",
    title: "Next.js Developer Intern",
    slug: "nextjs-developer-intern",
    department: "Engineering",
    category: "internship",
    jobType: "Internship (Unpaid Mentorship)",
    location: "Remote, India",
    workMode: "Remote",
    summary: "Next.js App Router, Server Actions, React Server Components (RSC), and Turbopack.",
  },
  {
    id: "pos-6",
    title: "MERN Stack Developer Intern",
    slug: "mern-stack-developer-intern",
    department: "Engineering",
    category: "internship",
    jobType: "Internship (Unpaid Mentorship)",
    location: "Remote, India",
    workMode: "Remote",
    summary: "MongoDB Mongoose schemas, Express.js middleware, React 19 UI, and secure JWT auth.",
  },
  {
    id: "pos-7",
    title: "Full-Stack Developer Intern",
    slug: "full-stack-developer-intern",
    department: "Engineering",
    category: "internship",
    jobType: "Internship (Unpaid Mentorship)",
    location: "Remote, India",
    workMode: "Remote",
    summary: "End-to-end full-stack development, relational databases, Git workflows, and API pipelines.",
  },
]

export function CareersPositionsTable() {
  const [selectedLocation, setSelectedLocation] = useState<string>("All locations")
  const [selectedTeam, setSelectedTeam] = useState<string>("All teams")
  const [searchQuery, setSearchQuery] = useState<string>("")

  const filteredPositions = useMemo(() => {
    return ALL_POSITIONS.filter((pos) => {
      // Location filter
      if (selectedLocation !== "All locations") {
        if (selectedLocation === "Remote" && pos.workMode !== "Remote") return false
        if (selectedLocation === "On-Site / Hybrid" && pos.workMode === "Remote") return false
      }

      // Team / Category filter
      if (selectedTeam !== "All teams") {
        if (selectedTeam === "Engineering" && pos.department !== "Engineering") return false
        if (selectedTeam === "Design" && pos.department !== "Design") return false
        if (selectedTeam === "Internships" && pos.category !== "internship") return false
        if (selectedTeam === "Full-Time" && pos.category !== "fulltime") return false
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim()
        const matchesTitle = pos.title.toLowerCase().includes(query)
        const matchesLoc = pos.location.toLowerCase().includes(query)
        const matchesType = pos.jobType.toLowerCase().includes(query)
        const matchesDept = pos.department.toLowerCase().includes(query)
        if (!matchesTitle && !matchesLoc && !matchesType && !matchesDept) return false
      }

      return true
    })
  }, [selectedLocation, selectedTeam, searchQuery])

  return (
    <section id="open-positions" className="py-20 lg:py-28 bg-white border-b border-[#E2E6EB] scroll-mt-12">
      <div className="site-container max-w-6xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-[#17191B] tracking-tight">
            Open positions.
          </h2>
          <p className="text-[#5A626A] text-sm sm:text-base mt-4 leading-relaxed font-light">
            If you want to share our mission of building reliable enterprise platforms and high-utility software systems,
            we&rsquo;d love to hear from you.
          </p>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 w-full max-w-3xl mx-auto">
          {/* Location Dropdown */}
          <div className="relative w-full sm:w-auto">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full sm:w-44 appearance-none bg-white border border-[#E2E6EB] hover:border-[#CBD5E1] rounded-xl px-4 py-2.5 text-xs sm:text-[13px] text-[#17191B] font-medium pr-9 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20 cursor-pointer"
            >
              <option value="All locations">All locations</option>
              <option value="Remote">Remote [India]</option>
              <option value="On-Site / Hybrid">Indore [On-Site / Hybrid]</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#8C94A6] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Teams Dropdown */}
          <div className="relative w-full sm:w-auto">
            <select
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
              className="w-full sm:w-44 appearance-none bg-white border border-[#E2E6EB] hover:border-[#CBD5E1] rounded-xl px-4 py-2.5 text-xs sm:text-[13px] text-[#17191B] font-medium pr-9 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20 cursor-pointer"
            >
              <option value="All teams">All teams</option>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="Internships">Internships (Mentorship)</option>
              <option value="Full-Time">Full-Time Roles</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#8C94A6] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:flex-1">
            <Search className="w-4 h-4 text-[#8C94A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by role, skill, or location..."
              className="w-full bg-white border border-[#E2E6EB] hover:border-[#CBD5E1] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-[13px] text-[#17191B] placeholder-[#8C94A6] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20"
            />
          </div>
        </div>

        {/* Positions Table Container */}
        <div className="border border-[#E2E6EB] rounded-2xl overflow-hidden bg-white shadow-xs">
          {/* Department Header */}
          <div className="bg-[#F8F9FA] px-6 sm:px-8 py-4 border-b border-[#E2E6EB] flex items-center justify-between">
            <h3 className="font-heading font-semibold text-sm sm:text-base text-[#17191B] flex items-center gap-2">
              <span>{selectedTeam === "All teams" ? "Engineering & Product" : selectedTeam}</span>
              <span className="text-xs font-mono text-[#8C94A6] font-normal">
                [{filteredPositions.length}]
              </span>
            </h3>
            <span className="text-[11px] font-mono text-[#5227FF] uppercase tracking-wider hidden sm:inline-block">
              Wolvexis Career &amp; Mentorship Desk
            </span>
          </div>

          {/* Explicit Table Columns Header Bar (Hidden on tiny screens, visible on tablet & desktop) */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 sm:px-8 py-3 bg-[#F1F5F9]/60 border-b border-[#E2E6EB] text-[11px] font-mono uppercase tracking-wider text-[#64748B] font-semibold">
            <div className="col-span-1">#</div>
            <div className="col-span-4">Position / Role</div>
            <div className="col-span-3">Job Type</div>
            <div className="col-span-2">Location &amp; Mode</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Table Rows */}
          {filteredPositions.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <p className="text-sm text-[#5A626A]">No open positions found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedLocation("All locations")
                  setSelectedTeam("All teams")
                  setSearchQuery("")
                }}
                className="text-xs font-semibold text-[#5227FF] hover:underline cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E2E6EB]">
              {filteredPositions.map((pos, idx) => {
                const indexStr = String(idx + 1).padStart(2, "0")
                const isIntern = pos.category === "internship"

                return (
                  <div
                    key={pos.id}
                    className="group px-6 sm:px-8 py-5 flex flex-col md:grid md:grid-cols-12 items-start md:items-center gap-4 hover:bg-[#F9FAFC] transition-colors"
                  >
                    {/* Column 1: Index */}
                    <div className="hidden md:block col-span-1">
                      <span className="text-xs font-mono text-[#8C94A6] tabular-nums font-medium">
                        {indexStr}
                      </span>
                    </div>

                    {/* Column 2: Position Title & Summary */}
                    <div className="w-full md:col-span-4 min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="md:hidden text-xs font-mono text-[#8C94A6] tabular-nums font-medium">
                          {indexStr}.
                        </span>
                        <Link
                          href={`/careers/${pos.slug}`}
                          className="font-heading font-semibold text-sm sm:text-[15px] text-[#17191B] group-hover:text-[#5227FF] transition-colors hover:underline"
                        >
                          {pos.title}
                        </Link>
                      </div>
                      <p className="text-xs text-[#64748B] line-clamp-1">
                        {pos.summary}
                      </p>
                    </div>

                    {/* Column 3: Job Type */}
                    <div className="md:col-span-3 flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${isIntern
                          ? "bg-amber-50 text-amber-800 border border-amber-200"
                          : "bg-blue-50 text-blue-800 border border-blue-200"
                          }`}
                      >
                        {isIntern ? (
                          <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
                        ) : (
                          <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                        )}
                        <span>{pos.jobType}</span>
                      </span>
                    </div>

                    {/* Column 4: Location & Work Mode */}
                    <div className="md:col-span-2 flex items-center gap-1.5 text-xs text-[#5A626A]">
                      <MapPin className="w-3.5 h-3.5 text-[#8C94A6] shrink-0" />
                      <span>{pos.location}</span>
                      <span className="text-[11px] font-mono bg-[#F1F5F9] px-1.5 py-0.5 rounded text-[#475569]">
                        [{pos.workMode}]
                      </span>
                    </div>

                    {/* Column 5: Action / Detail & Apply Buttons (Ellipse Rounded-Full matching website) */}
                    <div className="w-full md:col-span-2 flex items-center justify-start md:justify-end gap-2 pt-2 md:pt-0">
                      <Link
                        href={`/careers/${pos.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#E2E6EB] hover:border-[#5227FF]/40 bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#17191B] hover:text-[#5227FF] transition-all shadow-2xs"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3 h-3 text-[#8C94A6] group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                      <Link
                        href={`/careers/apply?role=${encodeURIComponent(pos.title)}`}
                        className="inline-flex items-center gap-1.5 px-4.5 py-1.5 rounded-full bg-[#0B1F44] hover:bg-[#132D5E] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xs hover:shadow-md"
                      >
                        <span>Apply</span>
                        <ArrowUpRight className="w-3 h-3 text-[#D4AF6A]" />
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#717886] font-mono px-2">
          <span>&bull; All student internship tracks are structured, unpaid learning &amp; mentorship tracks.</span>
          <Link
            href="/careers/status"
            className="text-[#5227FF] hover:underline font-semibold"
          >
            Already applied? Track your application live &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CareersPositionsTable
