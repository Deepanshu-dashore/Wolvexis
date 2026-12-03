import type { Metadata } from "next"
import { CheckCircle2, ArrowRight, ShieldCheck, Clock, Terminal } from "lucide-react"
import { METHODOLOGY_STAGES } from "@/lib/data/site-content"
import { CtaBanner } from "@/components/sections/cta-banner"
import { PageHero } from "@/components/layout/page-hero"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "How We Work — Engineering Delivery Methodology",
  description:
    "Learn about Wolvexis Technologies' disciplined 8-stage software delivery methodology: from discovery and system architecture design to CI/CD deployment and long-term support.",
  alternates: {
    canonical: `${SITE_URL}/how-we-work`,
  },
  openGraph: {
    title: "How We Work — 8-Stage Delivery Methodology | Wolvexis Technologies",
    description:
      "Transparent, milestone-driven software engineering from technical discovery and system design to production deployment.",
    url: `${SITE_URL}/how-we-work`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Wolvexis Technologies Delivery Methodology" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How We Work — Wolvexis Technologies",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function HowWeWorkPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Engineering Discipline"
        title="A delivery methodology built on transparency and rigor."
        description="We replace chaotic development cycles with an orderly 8-stage engineering process designed to mitigate risk, ensure software quality, and provide complete visibility."
      />

      {/* Methodology Principles Callout */}
      <section className="bg-[#F5F7FA] border-b border-[#E2E6EB] py-12">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white border border-[#E2E6EB] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#0B1F44]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-heading font-semibold text-[#17191B]">Predictable Sprints</h3>
                <p className="text-xs text-[#5A626A] leading-relaxed">
                  Two-week delivery cycles with working software demonstrations and transparent burndown charts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white border border-[#E2E6EB] flex items-center justify-center shrink-0">
                <Terminal className="w-5 h-5 text-[#0B1F44]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-heading font-semibold text-[#17191B]">Strict Code Quality</h3>
                <p className="text-xs text-[#5A626A] leading-relaxed">
                  Automated test suites, type validation, security audits, and mandatory peer review for every commit.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white border border-[#E2E6EB] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#0B1F44]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-heading font-semibold text-[#17191B]">No Black Box</h3>
                <p className="text-xs text-[#5A626A] leading-relaxed">
                  Full client access to Git repositories, architecture diagrams, sprint boards, and staging builds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8-Stage Timeline */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="site-container">
          <div className="max-w-2xl mb-16 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
              The 8-Stage Lifecycle
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
              From business understanding to continuous evolution.
            </h2>
            <p className="text-[#5A626A] text-base font-light">
              Each stage produces verified architectural artifacts and functional increments.
            </p>
          </div>

          <div className="relative border-l border-[#E2E6EB] ml-4 sm:ml-8 space-y-16">
            {METHODOLOGY_STAGES.map((stage) => (
              <div key={stage.step} className="relative pl-8 sm:pl-12 group">
                {/* Timeline node */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-none bg-[#0B1F44] text-white flex items-center justify-center text-xs font-mono font-bold border-2 border-white shadow-xs group-hover:bg-[#2563EB] transition-colors">
                  {stage.step}
                </div>

                <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 sm:p-10 space-y-6 transition-all duration-200 hover:border-[#0B1F44]/40 hover:shadow-xs">
                  <div className="space-y-2">
                    <span className="text-xs font-mono text-[#D4AF6A] uppercase tracking-wider font-semibold">
                      Stage {stage.step} — {stage.subtitle}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-[#17191B]">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-[#5A626A] leading-relaxed max-w-3xl">
                      {stage.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#E2E6EB]">
                    {/* Activities */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                        Key Engineering Activities
                      </h4>
                      <ul className="space-y-2.5">
                        {stage.activities.map((act) => (
                          <li key={act} className="flex items-start gap-2.5 text-xs text-[#5A626A]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0B1F44] shrink-0 mt-0.5" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Deliverables */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                        Verified Deliverables
                      </h4>
                      <div className="space-y-2">
                        {stage.deliverables.map((del) => (
                          <div
                            key={del}
                            className="bg-white border border-[#E2E6EB] px-3.5 py-2 text-xs font-mono text-[#0B1F44] flex items-center justify-between"
                          >
                            <span>{del}</span>
                            <ArrowRight className="w-3 h-3 text-[#D4AF6A]" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CtaBanner
        headline="Experience disciplined engineering on your next initiative."
        subline="Let's align on technical scope, delivery timelines, and architectural requirements."
        buttonText="Schedule an Architecture Review"
      />
    </div>
  )
}
