import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Sparkles,
  Smartphone,
  BarChart3,
  Server,
  Zap,
  Lock,
  RefreshCw,
  Database,
  Cloud,
  FileText,
  Boxes,
} from "lucide-react"
import { PROJECTS } from "@/lib/data/site-content"
import { SectionBadge } from "@/components/ui/section-badge"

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

  const isOmniPOS = project.id === "billing-application"
  const heroImageSrc = isOmniPOS ? "/images/projects/omnipos-illustration.png" : project.image
  const mobileImageSrc = isOmniPOS ? "/images/projects/omnipos-mobile.png" : project.image

  // Bento Feature items tailored to project
  const bentoFeatures = isOmniPOS
    ? [
        {
          title: "High-Throughput POS Engine",
          description: "Sub-millisecond barcode lookups, offline transaction buffering, and multi-lane cashier synchronization.",
          badge: "Sub-80ms Latency",
          visual: "pos-engine",
        },
        {
          title: "Multi-Warehouse Inventory Mesh",
          description: "Automated stock reconciliation across distributed regional depots with real-time transfer telemetry.",
          badge: "Real-Time Sync",
          visual: "inventory",
        },
        {
          title: "Automated Fiscal & GST Invoicing",
          description: "Instant tax calculation, compliant audit seals, and multi-currency PDF invoice generation.",
          badge: "Tax Compliant",
          visual: "invoicing",
        },
        {
          title: "Offline-First Resilient Buffer",
          description: "Zero register lockups during internet downtime with automatic IndexedDB queue replication.",
          badge: "Zero Downtime",
          visual: "offline",
        },
        {
          title: "Role-Based Audit & Security",
          description: "Tamper-evident manager overrides, shift cash drawer balancing, and granular cryptographic logs.",
          badge: "Role-Based Access",
          visual: "security",
        },
        {
          title: "Executive Revenue Telemetry",
          description: "Live gross margin streams, top-performing SKU rankings, and automated end-of-day sales reports.",
          badge: "Live Telemetry",
          visual: "telemetry",
        },
      ]
    : project.features.map((f, idx) => ({
        title: f,
        description: `Mission-critical capability module delivered and production-verified for ${project.title}.`,
        badge: `Module 0${idx + 1}`,
        visual: "default",
      }))

  return (
    <div className="flex flex-col bg-white">
      {/* 1. Editorial Hero Header */}
      <section className="bg-[#0B132B] text-white pt-24 pb-16 lg:pt-28 lg:pb-20 relative overflow-hidden">
        {/* Soft radial glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-radial-[at_50%_50%] from-[#5227FF]/20 via-[#FF9FFC]/10 to-transparent blur-3xl pointer-events-none" />

        <div className="site-container relative z-10">
          <div className="max-w-4xl space-y-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#93C5FD] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Case Studies</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <SectionBadge
                label={project.category}
                icon="cpu"
                variant="tech-glow"
                pill
                uppercase={false}
              />
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{project.liveBadge || "Live in Production"}</span>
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
                  <div key={m.label} className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 space-y-1 backdrop-blur-xs">
                    <p className="text-xs font-mono uppercase tracking-wider text-white/60">
                      {m.label}
                    </p>
                    <p className="text-2xl sm:text-3xl font-bold font-mono text-white">
                      {m.value}
                    </p>
                    {m.change && (
                      <p className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                        <span>↑</span>
                        <span>{m.change}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Hero Visual Showcase with Window Chrome */}
      <section className="bg-gradient-to-b from-[#0B132B] to-[#F8FAFC] pb-12 sm:pb-16 pt-0">
        <div className="site-container">
          <div className="rounded-3xl border border-white/20 overflow-hidden shadow-2xl bg-white max-w-5xl mx-auto transform -translate-y-6 sm:-translate-y-10">
            {/* Window Chrome Title Bar */}
            <div className="bg-[#0A0D18] px-5 py-3.5 flex items-center justify-between border-b border-white/10 text-white">
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                <span className="ml-3 font-mono text-xs text-white/60 hidden sm:inline">
                  {project.slugUrl || `system.wolvexis.io/${project.id}`}
                </span>
              </div>
              <span className="font-mono text-xs text-[#93C5FD]">
                Architecture Preview &bull; Production Instance
              </span>
            </div>

            <div className="relative aspect-16/9 sm:aspect-21/9 w-full bg-slate-50 overflow-hidden flex items-center justify-center p-2 sm:p-4">
              <Image
                src={heroImageSrc}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Verified Technology Stack — Node Style */}
      <section className="py-12 bg-white border-y border-[#E2E8F0]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-widest text-[#5227FF] font-semibold">
                Core Stack
              </span>
              <h3 className="text-lg font-bold font-heading text-[#0F172A]">
                Production Technology Node Matrix
              </h3>
            </div>

            {/* Technology Node Chips */}
            <div className="flex flex-wrap items-center gap-2.5">
              {project.technologies.map((t) => (
                <div
                  key={t}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] hover:border-[#5227FF]/50 text-xs font-mono text-[#0F172A] transition-all shadow-2xs group"
                >
                  <span className="w-2 h-2 rounded-full bg-[#5227FF] group-hover:scale-125 transition-transform" />
                  <span className="font-semibold">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Architecture & Challenges Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left: Challenge and Solution */}
            <div className="lg:col-span-8 space-y-16">
              {/* Section 01: The Challenge */}
              <div className="space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#5227FF] font-semibold">
                  01 / The Operational Challenge
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#0F172A] tracking-tight">
                  Addressing Critical Inefficiencies &amp; Scale Bottlenecks
                </h2>
                <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-light">
                  {project.challenge}
                </p>
              </div>

              {/* Section 02: Architecture & Engineering Blueprint */}
              <div className="space-y-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#5227FF] font-semibold">
                  02 / The Engineering Solution
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#0F172A] tracking-tight">
                  Architectural Approach &amp; Implementation
                </h2>
                <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-light">
                  {project.solution}
                </p>

                {/* Architecture Highlights */}
                {project.architectureHighlights && project.architectureHighlights.length > 0 && (
                  <div className="p-6 sm:p-8 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-4">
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
            </div>

            {/* Right Sidebar: Context & Specifications */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-3xl p-6 sm:p-7 space-y-6 sticky top-24 shadow-2xs">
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
                    <span className="text-emerald-600 font-semibold text-sm mt-0.5 block flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Live in Production</span>
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0]">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-2xl transition-all shadow-md hover:shadow-lg"
                  >
                    <span>Discuss Similar System</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bento Product Features Grid (Inspired by Reference Image 1 — Osome Style) */}
      <section className="py-20 lg:py-28 bg-[#FBF9F6] border-y border-[#EBE8E2]">
        <div className="site-container space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#5227FF] font-semibold block">
              PRODUCT FEATURES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#0F172A] tracking-tight leading-tight">
              Unified platform for enterprise growth
            </h2>
            <p className="text-base sm:text-lg text-[#5A626A] font-light leading-relaxed">
              Engineered with decoupled microservices, high-velocity cash registers, and automated multi-channel reconciliation.
            </p>
          </div>

          {/* Bento Grid (3x2 or responsive cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {bentoFeatures.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 sm:p-8 border border-[#EBE8E2] hover:border-[#5227FF]/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#5227FF] bg-[#F5F3FF] px-2.5 py-1 rounded-full font-bold border border-[#DDD6FE]">
                      {item.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-[#0F172A] group-hover:text-[#5227FF] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Micro-UI Diagram inside Card */}
                <div className="mt-6 pt-5 border-t border-slate-100 bg-[#F8FAFC] rounded-2xl p-4">
                  {item.visual === "pos-engine" && (
                    <div className="space-y-2 text-[11px] font-mono">
                      <div className="flex justify-between text-slate-500">
                        <span>Barcode Scan:</span>
                        <span className="text-emerald-600 font-bold">0.042 ms</span>
                      </div>
                      <div className="flex justify-between text-slate-700 font-bold border-t border-slate-200 pt-1">
                        <span>Register #04:</span>
                        <span className="text-[#5227FF]">READY &bull; SYNCED</span>
                      </div>
                    </div>
                  )}

                  {item.visual === "inventory" && (
                    <div className="space-y-1.5 text-[11px] font-mono">
                      <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                        <div className="bg-[#5227FF] h-2 rounded-full w-[78%]" />
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500 pt-0.5">
                        <span>Warehouse Alpha</span>
                        <span className="font-bold text-slate-700">78% Capacity</span>
                      </div>
                    </div>
                  )}

                  {item.visual === "invoicing" && (
                    <div className="flex items-center justify-between text-[11px] font-mono bg-white p-2 rounded-lg border border-slate-200">
                      <span className="text-slate-600">GST Invoice #8921</span>
                      <span className="text-emerald-600 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Signed</span>
                      </span>
                    </div>
                  )}

                  {item.visual === "offline" && (
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-600">
                      <RefreshCw className="w-3.5 h-3.5 text-[#5227FF] animate-spin" />
                      <span>IndexedDB Offline Queue: Active</span>
                    </div>
                  )}

                  {item.visual === "security" && (
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-600">
                      <span className="flex items-center gap-1.5">
                        <Lock className="w-3 h-3 text-[#5227FF]" />
                        <span>Manager Pin:</span>
                      </span>
                      <span className="font-bold text-slate-800">Auth Verified</span>
                    </div>
                  )}

                  {item.visual === "telemetry" && (
                    <div className="flex items-center gap-1.5 h-6">
                      {[40, 65, 80, 50, 95, 75, 100].map((val, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-[#5227FF]/70 hover:bg-[#5227FF] rounded-t transition-all"
                          style={{ height: `${val}%` }}
                        />
                      ))}
                    </div>
                  )}

                  {item.visual === "default" && (
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Production Verified Architecture</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Middle Command-Center CTA Banner (Inspired by Reference Image 2 — Osome Style) */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="site-container">
          <div className="relative rounded-3xl bg-[#0B132B] text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
            {/* Ambient soft glow */}
            <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#5227FF]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">
              {/* Left Column: Heading, Subtitle & Pill Buttons */}
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#93C5FD] font-semibold block">
                  MOBILE COMMAND CENTER
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight leading-tight">
                  Your business command centre, right in your pocket
                </h2>

                <p className="text-white/80 text-base sm:text-lg font-light leading-relaxed">
                  Run multi-store retail operations anywhere. Monitor live register cash drawers, track gross margins, and authorize floor discounts straight from your mobile executive console.
                </p>

                {/* Pill Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-white hover:bg-slate-100 text-[#0B132B] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
                  >
                    <span>Schedule Discovery</span>
                    <ArrowUpRight className="w-4 h-4 text-[#0B132B]" />
                  </Link>

                  <Link
                    href="/what-we-do"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent hover:bg-white/10 text-white border border-white/25 text-xs font-semibold uppercase tracking-wider rounded-full transition-all"
                  >
                    <span>View Architecture</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Mobile 3D Illustration Mockup */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="relative w-full max-w-[340px] aspect-3/4 rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-white/5 backdrop-blur-md group">
                  <Image
                    src={mobileImageSrc}
                    alt="Mobile Command Center"
                    fill
                    sizes="(max-width: 1024px) 100vw, 340px"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Verified Operational Outcomes */}
      <section className="py-16 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="site-container max-w-4xl space-y-6">
          <div className="space-y-2 text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-[#5227FF] font-semibold block">
              04 / Verified Impact
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#0F172A]">
              Measurable Operational Outcomes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {project.verifiedOutcomes.map((outcome) => (
              <div
                key={outcome}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-5 flex items-start gap-3.5 shadow-2xs"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-[#1E293B] leading-relaxed">
                  {outcome}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Closing CTA Banner (Inspired by Reference Image 3 — Osome Style) */}
      <section className="py-20 lg:py-28 bg-[#0B132B] text-white relative overflow-hidden">
        <div className="site-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight leading-tight">
                Ready to start your project?
              </h2>

              <p className="text-white/80 text-base sm:text-lg font-light leading-relaxed max-w-xl">
                Partner with Wolvexis Technologies to architect, deploy, and scale custom enterprise software engineered for your organization&apos;s exact requirements.
              </p>

              {/* Pill Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-slate-100 text-[#0B132B] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-lg hover:shadow-xl"
                >
                  <span>Get started</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0B132B]" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-transparent hover:bg-white/10 text-white border border-white/25 text-xs font-semibold uppercase tracking-wider rounded-full transition-all"
                >
                  <span>Talk to engineering</span>
                </Link>
              </div>
            </div>

            {/* Right Graphic / 3D Isometric Art */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-[380px] aspect-4/3 rounded-3xl overflow-hidden border border-white/15 bg-white/5 backdrop-blur-md p-4">
                <Image
                  src={heroImageSrc}
                  alt="Enterprise Architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Other Case Studies Navigation */}
      <section className="py-16 bg-white border-t border-[#E2E8F0]">
        <div className="site-container space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-heading text-[#0F172A]">
              Explore Other Case Studies
            </h3>
            <Link
              href="/projects"
              className="text-xs font-mono uppercase tracking-wider font-bold text-[#5227FF] hover:underline"
            >
              View All Projects &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherProjects.map((p) => (
              <Link
                key={p.id}
                href={p.href}
                className="group block p-6 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#5227FF] hover:bg-white hover:shadow-lg transition-all"
              >
                <span className="text-[11px] font-mono text-[#5227FF] uppercase font-bold">
                  {p.category}
                </span>
                <h4 className="text-base font-bold text-[#0F172A] group-hover:text-[#5227FF] transition-colors mt-2">
                  {p.title}
                </h4>
                <p className="text-xs text-[#64748B] line-clamp-2 mt-2 leading-relaxed">
                  {p.summary}
                </p>
                <div className="pt-4 mt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-mono text-[#5227FF]">
                  <span>Read case study</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
