import type { Metadata } from "next"
import Link from "next/link"
import {
  GraduationCap,
  Briefcase,
  Code2,
  Users,
  ArrowUpRight,
  Terminal,
  Sparkles,
  ShieldCheck,
  Palette,
  Layers,
  Globe,
  Database,
  Cpu,
} from "lucide-react"
import { CtaBanner } from "@/components/sections/cta-banner"
import { PageHero } from "@/components/layout/page-hero"
import { InternshipCard } from "@/components/cards/internship-card"
import { INTERNSHIP_ROLES, FULLTIME_ROLES } from "@/lib/data/careers-content"

export const metadata: Metadata = {
  title: "Careers & Internships — Wolvexis Technologies",
  description:
    "Explore engineering opportunities, student internships (UI/UX, Frontend, Next.js, MERN, Full-Stack), and project-based professional development at Wolvexis Technologies.",
}

const roleIconMap: Record<string, any> = {
  "ui-ux-designer-intern": Palette,
  "frontend-developer-intern": Code2,
  "nextjs-developer-intern": Globe,
  "mern-stack-developer-intern": Database,
  "full-stack-developer-intern": Layers,
  "full-stack-software-engineer": Terminal,
  "backend-systems-engineer": Cpu,
}

export default function CareersPage() {
  return (
    <div className="flex flex-col">
      {/* Editorial Hero with Interactive GhostFibers Canvas Background */}
      <PageHero
        badge="People & Growth"
        title="Grow your engineering journey."
        description="We believe strong engineering careers are built through disciplined software craftsmanship, direct codebase mentorship, and transparent learning."
      >
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="#internships"
            className="px-6 py-3 rounded-full bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
          >
            Explore Internships
          </Link>
          <Link
            href="/careers/apply"
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-wider transition-colors"
          >
            Apply for Internship / Job
          </Link>
          <Link
            href="/careers/status"
            className="px-5 py-3 rounded-full border border-white/25 hover:bg-white/10 text-[#D4AF6A] text-xs font-mono font-medium tracking-wide transition-colors"
          >
            Track Application Status &rarr;
          </Link>
        </div>
      </PageHero>

      {/* Engineering Culture Values */}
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
          STUDENT INTERNSHIPS (CLEAN ACCORDION DETAILS CARDS)
      ======================================================== */}
      <section id="internships" className="py-20 lg:py-28 bg-[#F8F9FA] border-b border-[#E2E6EB] scroll-mt-24">
        <div className="site-container">
          <div className="max-w-3xl mb-12 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5227FF]">
              <GraduationCap className="w-4 h-4 text-[#5227FF]" />
              <span>Student &amp; Early-Career Internship Programs</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B]">
              Open Internship Tracks (Unpaid Learning &amp; Mentorship)
            </h2>
            <p className="text-[#5A626A] text-base leading-relaxed font-light">
              We practice radical transparency: our student internships are structured, unpaid learning &amp; mentorship tracks.
              We do not charge training fees, and we do not sell fake employment guarantees. Interns work alongside senior engineers,
              submit real Git pull requests, receive architecture code reviews, and earn an official company-issued completion certificate.
            </p>
          </div>

          <div className="space-y-4">
            {INTERNSHIP_ROLES.map((intern) => (
              <InternshipCard
                key={intern.slug}
                intern={{
                  title: intern.title,
                  slug: intern.slug,
                  type: intern.type,
                  stipendNote: intern.stipendNote || "",
                  iconName: intern.iconName,
                  focus: intern.focus,
                  description: intern.description,
                  highlights: intern.highlights || [],
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          FULL-TIME ENGINEERING ROLES
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-2xl mb-12 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#5227FF]">
              Experienced Engineering Roles
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B]">
              Full-Time Positions
            </h2>
            <p className="text-[#5A626A] text-sm leading-relaxed">
              For engineers who care deeply about maintainability, deterministic architecture, and zero-downtime execution.
            </p>
          </div>

          <div className="space-y-5">
            {FULLTIME_ROLES.map((role) => (
              <div
                key={role.slug}
                className="bg-[#F5F7FA] border border-[#E2E6EB] hover:border-[#5227FF]/40 rounded-2xl p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-200 hover:shadow-md"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-heading font-semibold text-[#17191B]">{role.title}</h3>
                    <span className="text-[11px] font-mono bg-white border border-[#E2E6EB] px-2.5 py-0.5 rounded-full text-[#0B1F44] font-semibold">
                      {role.type}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#5227FF]">{role.focus}</p>
                  <p className="text-sm text-[#5A626A] leading-relaxed pt-1">{role.description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
                  <Link
                    href={`/careers/${role.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#5227FF] hover:text-[#4318FF] hover:bg-[#5227FF]/5 rounded-full transition-colors"
                  >
                    <span>View Role</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/careers/apply?role=${encodeURIComponent(role.title)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F44] hover:bg-[#132D5E] text-white text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap transition-colors shadow-sm"
                  >
                    <span>Apply</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        headline="Ready to build meaningful software with us?"
        subline="Send us your GitHub, portfolio, or resume and tell us about a problem you loved solving."
        buttonText="Go to Application Portal"
        href="/careers/apply"
      />
    </div>
  )
}
