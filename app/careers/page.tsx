import type { Metadata } from "next"
import Link from "next/link"
import { Users, Code2, Terminal } from "lucide-react"
import { CtaBanner } from "@/components/sections/cta-banner"
import { CareersPositionsTable } from "@/components/sections/careers-positions-table"
import { TeamQuotesSection } from "@/components/sections/team-quotes-section"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Careers & Internships",
  description:
    "Explore software engineering careers, student internships (UI/UX, Frontend, Next.js, MERN, Full-Stack), and project-based mentorship at Wolvexis Technologies.",
  keywords: [
    "Wolvexis Technologies careers",
    "software engineering internships Indore",
    "Next.js developer jobs India",
    "MERN stack internship",
    "full-stack engineering jobs",
  ],
  alternates: {
    canonical: `${SITE_URL}/careers`,
  },
  openGraph: {
    title: "Engineering Careers & Internships — Wolvexis Technologies",
    description:
      "Join our engineering team in building distributed systems, Next.js platforms, and enterprise cloud solutions. Apply for full-time engineering roles and mentorship internships.",
    url: `${SITE_URL}/careers`,
    siteName: "Wolvexis Technologies",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Careers & Internships at Wolvexis Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers & Internships — Wolvexis Technologies",
    description:
      "Join our engineering team. Explore full-time roles and practical student mentorship internships at Wolvexis Technologies.",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function CareersPage() {
  return (
    <div className="flex flex-col">
      {/* ========================================================
          FULL-SCREEN IMMERSIVE HERO WITH TEAM BACKGROUND
      ======================================================== */}
      <section className="relative h-[100dvh] min-h-[560px] overflow-hidden">
        <div className="absolute inset-0 will-change-transform">
          <div
            className="absolute inset-0 bg-cover bg-center scale-110 bg-scroll md:bg-fixed"
            style={{ backgroundImage: `url('/images/careers-hero-team.jpg')` }}
          />
          <div className="absolute inset-0 bg-black/60 md:bg-black/55 backdrop-blur-[1px]" />
        </div>

        <div className="relative z-10 h-full flex items-center justify-center px-4 sm:px-6 md:px-10 lg:px-11">
          <div className="max-w-7xl mx-auto lg:mx-24 flex flex-col items-center text-center">
            <span className="text-xs sm:text-sm tracking-[0.3em] uppercase text-white font-mono">
              Career Programs
            </span>
            <div className="h-px w-full max-w-[180px] sm:max-w-[230px] mt-3 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-white font-heading tracking-tight">
              Empower Your Career
            </h1>
            <p className="text-sm sm:text-base text-gray-300 mt-4 max-w-4xl leading-relaxed font-light">
              Join our structured talent programs designed to enhance skills, foster innovation, and prepare you for leadership and technical excellence. Explore tracks across AI, Web Development, Product Engineering, and more.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
              <a
                href="#open-positions"
                className="px-6 py-3 rounded-full bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
              >
                View Open Positions
              </a>
              <Link
                href="/careers/apply"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold tracking-wider transition-colors backdrop-blur-sm"
              >
                Apply Online
              </Link>
              <Link
                href="/careers/status"
                className="px-5 py-3 rounded-full border border-white/25 hover:bg-white/10 text-[#D4AF6A] text-xs font-mono font-medium tracking-wide transition-colors backdrop-blur-sm"
              >
                Track Application Status &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          OPEN POSITIONS (ATTIO-STYLE TABLE WITH EXPLICIT COLUMNS)
      ======================================================== */}
      <CareersPositionsTable />

      {/* ========================================================
          VOICES FROM OUR ENGINEERS: "OUR TEAM SAYS IT BEST" SLIDER
      ======================================================== */}
      <TeamQuotesSection />

      {/* ========================================================
          ENGINEERING CULTURE VALUES
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-2xl mb-16 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#5227FF]">
              Our Engineering Ethos
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B]">
              No hype. Just disciplined software craftsmanship.
            </h2>
            <p className="text-[#5A626A] text-base font-light leading-relaxed">
              We do not measure productivity by hours seated or vanity lines of code. We value clarity of thought,
              reverence for maintainability, and empathy for the end user who relies on our software every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 space-y-4 rounded-2xl">
              <Terminal className="w-6 h-6 text-[#0B1F44]" />
              <h3 className="text-xl font-heading font-semibold text-[#17191B]">
                High Engineering Standards
              </h3>
              <p className="text-sm text-[#5A626A] leading-relaxed">
                Strict typing, automated testing, continuous integration, and disciplined peer reviews are
                standard baseline habits, not afterthought chores.
              </p>
            </div>

            <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 space-y-4 rounded-2xl">
              <Users className="w-6 h-6 text-[#0B1F44]" />
              <h3 className="text-xl font-heading font-semibold text-[#17191B]">
                Open Collaboration
              </h3>
              <p className="text-sm text-[#5A626A] leading-relaxed">
                Flat communication where technical merit and logical arguments outweigh seniority titles.
                Every engineer has a voice in architectural decisions.
              </p>
            </div>

            <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 space-y-4 rounded-2xl">
              <Code2 className="w-6 h-6 text-[#0B1F44]" />
              <h3 className="text-xl font-heading font-semibold text-[#17191B]">
                Continuous Mastery
              </h3>
              <p className="text-sm text-[#5A626A] leading-relaxed">
                We cultivate an environment of continuous technical reading, architecture teardowns, and
                hands-on experimentation with production-ready tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          CALL TO ACTION
      ======================================================== */}
      <CtaBanner
        headline="Ready to build meaningful software with us?"
        subline="Send us your GitHub, portfolio, or resume and tell us about a problem you loved solving."
        buttonText="Go to Application Portal"
        href="/careers/apply"
      />
    </div>
  )
}
