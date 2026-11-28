import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, CheckCircle2, Cpu, ArrowUpRight, Activity, ShieldCheck, Layers, Terminal } from "lucide-react"
import { PROJECTS } from "@/lib/data/site-content"
import { CtaBanner } from "@/components/sections/cta-banner"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.id,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.id === slug)

  if (!project) {
    return {
      title: "Project Not Found",
    }
  }

  return {
    title: `${project.title} — Case Study | Wolvexis Technologies`,
    description: project.summary,
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.id === slug)

  if (!project) {
    notFound()
  }

  const otherProjects = PROJECTS.filter((p) => p.id !== project.id).slice(0, 3)

  return (
    <div className="flex flex-col bg-white">
      {/* Editorial Hero matching Dovetail & Stripe style */}
      <section className="bg-[#0B132B] text-white pt-24 pb-16 lg:pt-28 lg:pb-20 relative overflow-hidden">
        <div className="site-container relative z-10">
          <div className="max-w-4xl space-y-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#93C5FD] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Case Studies</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-mono uppercase tracking-wider text-white border border-white/15">
                <Cpu className="w-3.5 h-3.5 text-[#5227FF]" />
                <span>{project.category}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{project.liveBadge || "Production Verified"}</span>
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight leading-[1.12]">
              {project.title}
            </h1>

            <p className="text-white/85 text-lg sm:text-xl font-light leading-relaxed max-w-3xl">
              {project.summary}
            </p>

            {/* Live Operational Metrics HUD Bar */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15">
                {project.metrics.map((m) => (
                  <div key={m.label} className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-1">
                    <p className="text-xs font-mono uppercase tracking-wider text-white/60">
                      {m.label}
                    </p>
                    <p className="text-2xl font-bold font-mono text-white">
                      {m.value}
                    </p>
                    {m.change && (
                      <p className="text-[11px] text-emerald-400 font-mono">
                        {m.change}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Case Study Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Content Area */}
            <div className="lg:col-span-8 space-y-16">
              {/* Featured Project Visual with Window Chrome */}
              <div className="rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-xl bg-[#0B132B]">
                <div className="bg-[#070A11] px-4 py-3 flex items-center justify-between border-b border-white/10 text-white">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#EF4444]/90" />
                    <span className="w-3 h-3 rounded-full bg-[#F59E0B]/90" />
                    <span className="w-3 h-3 rounded-full bg-[#10B981]/90" />
                    <span className="ml-3 font-mono text-xs text-white/50">
                      {project.slugUrl || `system.wolvexis.io/${project.id}`}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-white/40">Production Instance</span>
                </div>
                <div className="relative aspect-16/9 w-full bg-[#0A0D14] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Section 01: The Challenge */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5227FF] uppercase tracking-wider font-semibold">
                  <span>01 / The Operational Challenge</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#0F172A] tracking-tight">
                  Addressing Critical Inefficiencies &amp; Bottlenecks
                </h2>
                <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-light">
                  {project.challenge}
                </p>
              </div>

              {/* Section 02: Architecture & Engineering Blueprint */}
              <div className="space-y-6">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5227FF] uppercase tracking-wider font-semibold">
                  <span>02 / The Engineering Solution</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#0F172A] tracking-tight">
                  Architectural Approach &amp; Implementation
                </h2>
                <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-light">
                  {project.solution}
                </p>

                {/* Architecture Highlights */}
                {project.architectureHighlights && project.architectureHighlights.length > 0 && (
                  <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#0F172A] font-bold">
                      <Layers className="w-4 h-4 text-[#5227FF]" />
                      <span>Architecture Pillars</span>
                    </div>
                    <ul className="space-y-3">
                      {project.architectureHighlights.map((arch, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-[#334155]">
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                          <span>{arch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Section 03: Core Features */}
              <div className="space-y-6">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5227FF] uppercase tracking-wider font-semibold">
                  <span>03 / System Capabilities</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#0F172A] tracking-tight">
                  Delivered Production Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 space-y-2 hover:border-[#5227FF]/40 transition-colors"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#5227FF] shrink-0 mt-0.5" />
                        <span className="text-sm font-medium text-[#0F172A] leading-relaxed">
                          {feature}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 04: Verified Outcomes */}
              <div className="bg-[#0B132B] text-white p-8 sm:p-10 rounded-2xl space-y-6 shadow-xl">
                <span className="text-xs font-mono text-[#93C5FD] uppercase tracking-widest font-semibold block">
                  04 / Verified Impact &amp; ROI
                </span>
                <h3 className="text-2xl font-heading font-semibold text-white">
                  Measurable Operational Results
                </h3>
                <ul className="space-y-3.5">
                  {project.verifiedOutcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3 text-sm sm:text-base text-white/90">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-4 space-y-8 sticky top-24">
              {/* Project Snapshot Card */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 space-y-6 shadow-xs">
                <h3 className="text-xs font-mono font-bold tracking-wider uppercase text-[#0F172A]">
                  Platform Specifications
                </h3>

                <div className="space-y-4 text-xs">
                  <div>
                    <span className="text-[#64748B] block font-mono">DOMAIN &amp; CONTEXT</span>
                    <span className="text-[#0F172A] font-semibold text-sm mt-0.5 block">
                      {project.clientContext}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8F0]">
                    <span className="text-[#64748B] block font-mono">SECTOR</span>
                    <span className="text-[#0F172A] font-semibold text-sm mt-0.5 block">
                      {project.category}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8F0]">
                    <span className="text-[#64748B] block font-mono">STATUS</span>
                    <span className="text-emerald-600 font-semibold text-sm mt-0.5 block">
                      Live in Production
                    </span>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0F172A]">
                    <Cpu className="w-4 h-4 text-[#5227FF]" />
                    <span>Technology Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono bg-white border border-[#CBD5E1] text-[#334155] px-2.5 py-1 rounded-md font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Consultation CTA Button */}
                <div className="pt-4 border-t border-[#E2E8F0]">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-xl transition-all shadow-md"
                  >
                    <span>Discuss Similar System</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Related Projects */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#64748B]">
                  Other Case Studies
                </h4>
                <div className="space-y-3">
                  {otherProjects.map((p) => (
                    <Link
                      key={p.id}
                      href={p.href}
                      className="block p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#5227FF] hover:shadow-sm transition-all group"
                    >
                      <p className="text-[11px] font-mono text-[#64748B] uppercase">
                        {p.category}
                      </p>
                      <p className="text-sm font-bold text-[#0F172A] group-hover:text-[#5227FF] transition-colors mt-0.5">
                        {p.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <CtaBanner
        headline="Have an engineering initiative in mind?"
        subline="Let's review technical feasibility, architectural parameters, and implementation blueprints."
        buttonText="Discuss Your Project"
      />
    </div>
  )
}
