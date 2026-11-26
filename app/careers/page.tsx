import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, GraduationCap, Briefcase, Code2, Users, ArrowUpRight, Terminal } from "lucide-react"
import { CtaBanner } from "@/components/sections/cta-banner"

export const metadata: Metadata = {
  title: "Careers & Professional Development — Wolvexis Technologies",
  description:
    "Explore engineering opportunities, honest internship programs, and project-based professional development at Wolvexis Technologies.",
}

export default function CareersPage() {
  const tracks = [
    {
      title: "Full-Stack Software Engineer",
      type: "Full-Time / Hybrid",
      focus: "TypeScript, React, Next.js, Node.js, PostgreSQL",
      description:
        "Engineers who take pride in writing modular, well-tested code, modeling clean database schemas, and delivering intuitive user interfaces for enterprise systems.",
    },
    {
      title: "Backend & Systems Engineer",
      type: "Full-Time / Remote",
      focus: "Node.js, Go/Python, Docker, SQL optimization, Redis",
      description:
        "Specialists focused on high-throughput API design, distributed architecture resilience, cloud deployment pipelines, and transactional database integrity.",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Editorial Hero */}
      <section className="bg-[#0B1F44] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="site-container relative z-10">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase font-mono tracking-widest text-[#D4AF6A]">
              People &amp; Growth
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight leading-tight">
              Grow your engineering journey.
            </h1>
            <p className="text-white/85 text-lg sm:text-xl font-light leading-relaxed">
              We believe strong engineering communities are built through practical learning,
              collaboration, and meaningful project experience.
            </p>
          </div>
        </div>
      </section>

      {/* Culture & Standards */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-2xl mb-16 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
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
            <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 space-y-4">
              <Terminal className="w-6 h-6 text-[#0B1F44]" />
              <h3 className="text-xl font-heading font-semibold text-[#17191B]">
                High Engineering Standards
              </h3>
              <p className="text-sm text-[#5A626A] leading-relaxed">
                Strict typing, automated testing, continuous integration, and disciplined peer reviews are
                standard baseline habits, not afterthought chores.
              </p>
            </div>

            <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 space-y-4">
              <Users className="w-6 h-6 text-[#0B1F44]" />
              <h3 className="text-xl font-heading font-semibold text-[#17191B]">
                Open Collaboration
              </h3>
              <p className="text-sm text-[#5A626A] leading-relaxed">
                Flat communication where technical merit and logical arguments outweigh seniority titles.
                Every engineer has a voice in architectural decisions.
              </p>
            </div>

            <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 space-y-4">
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

      {/* Professional Development & Honest Internship Disclosure */}
      <section id="internships" className="py-20 lg:py-28 bg-[#F8F9FA] border-b border-[#E2E6EB] scroll-mt-24">
        <div className="site-container">
          <div className="max-w-3xl mb-12 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              <GraduationCap className="w-4 h-4 text-[#2563EB]" />
              <span>Professional Development &amp; Internship Programs</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B]">
              Transparent Learning. Honest Expectations.
            </h2>
            <p className="text-[#5A626A] text-base leading-relaxed font-light">
              At Wolvexis Technologies, we clearly distinguish between our actual internship programs, structured
              project-based learning, and mentorship tracks. We believe in intellectual honesty: we never sell false
              promises of guaranteed employment or decorative certificates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Real Internship Program */}
            <div className="bg-white border border-[#E2E6EB] p-8 sm:p-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold uppercase text-[#0B1F44] bg-[#F5F7FA] px-3 py-1">
                  Track A: Engineering Internship
                </span>
                <Briefcase className="w-5 h-5 text-[#0B1F44]" />
              </div>

              <h3 className="text-2xl font-heading font-semibold text-[#17191B]">
                Direct Codebase Mentorship
              </h3>

              <p className="text-sm text-[#5A626A] leading-relaxed">
                Selected interns work alongside senior engineers on production-bound modules, internal tools,
                and real client deliverables under direct supervision.
              </p>

              <ul className="space-y-2.5 pt-2">
                <li className="flex items-start gap-2.5 text-xs text-[#5A626A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1F44] shrink-0 mt-0.5" />
                  <span>Hands-on Git pull requests with thorough code review feedback</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-[#5A626A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1F44] shrink-0 mt-0.5" />
                  <span>Exposure to full-stack TypeScript, databases, and CI/CD workflows</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-[#5A626A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1F44] shrink-0 mt-0.5" />
                  <span>Honest performance evaluation based on technical growth and delivery</span>
                </li>
              </ul>
            </div>

            {/* Project-Based Learning */}
            <div className="bg-white border border-[#E2E6EB] p-8 sm:p-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold uppercase text-[#0B1F44] bg-[#F5F7FA] px-3 py-1">
                  Track B: Professional Development
                </span>
                <Code2 className="w-5 h-5 text-[#0B1F44]" />
              </div>

              <h3 className="text-2xl font-heading font-semibold text-[#17191B]">
                Practical System Construction
              </h3>

              <p className="text-sm text-[#5A626A] leading-relaxed">
                Structured development workshops where developers build realistic enterprise software
                (such as inventory engines, authentication services, or real-time queues) from scratch.
              </p>

              <ul className="space-y-2.5 pt-2">
                <li className="flex items-start gap-2.5 text-xs text-[#5A626A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1F44] shrink-0 mt-0.5" />
                  <span>Learn how to model relational database schemas under real constraints</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-[#5A626A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1F44] shrink-0 mt-0.5" />
                  <span>Write unit and integration tests to ensure deterministic behavior</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-[#5A626A]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1F44] shrink-0 mt-0.5" />
                  <span>Build genuine portfolio work backed by verifiable code repositories</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Tracks */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-2xl mb-12 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
              Open Engineering Roles
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B]">
              Active Engineering Tracks
            </h2>
            <p className="text-[#5A626A] text-sm leading-relaxed">
              We review applications on a rolling basis. If you care deeply about software quality, we would love to hear from you.
            </p>
          </div>

          <div className="space-y-6">
            {tracks.map((track) => (
              <div
                key={track.title}
                className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#0B1F44] transition-colors"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-heading font-semibold text-[#17191B]">{track.title}</h3>
                    <span className="text-[11px] font-mono bg-white border border-[#E2E6EB] px-2 py-0.5 text-[#0B1F44]">
                      {track.type}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#2563EB]">{track.focus}</p>
                  <p className="text-sm text-[#5A626A] leading-relaxed pt-1">{track.description}</p>
                </div>

                <Link
                  href="/contact?ref=careers"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B1F44] hover:bg-[#132D5E] text-white text-xs font-bold uppercase tracking-wider whitespace-nowrap self-start md:self-center transition-colors"
                >
                  <span>Apply for Role</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        headline="Ready to build meaningful software with us?"
        subline="Send us your GitHub, portfolio, or resume and tell us about a problem you loved solving."
        buttonText="Get in Touch"
        href="/contact?ref=careers"
      />
    </div>
  )
}
