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
  Zap,
  BarChart3,
  Layers,
  Sparkles,
  Lock,
  RefreshCw,
  Clock,
  Database,
  Printer,
  Barcode,
  ShoppingBag,
  Building2,
  Check,
} from "lucide-react"
import { PROJECTS } from "@/lib/data/site-content"
import { SectionBadge } from "@/components/ui/section-badge"
import { ProjectTechLoop } from "@/components/sections/project-tech-loop"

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

  return (
    <div className="flex flex-col bg-white text-[#17191B]">
      {/* ========================================================
          1. CLEAN WHITE HERO (MATCHING KITCHEN.CO REFERENCE IMAGE 1)
      ======================================================== */}
      <section className="bg-white pt-24 pb-16 lg:pt-32 lg:pb-24 border-b border-[#F0F2F5] relative overflow-hidden">
        {/* Subtle decorative background tint */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#5227FF]/5 via-[#FF9FFC]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="site-container relative z-10">
          {/* Breadcrumb Back Link */}
          <div className="mb-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#64748B] hover:text-[#5227FF] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Case Studies</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Category, Heading, Subtitle, CTA & Trust Subline */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#5227FF]">
                  {project.category}
                </span>
                <span className="text-[#CBD5E1]">&bull;</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-mono font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{project.liveBadge || "Production Verified"}</span>
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-[#0F172A] leading-[1.12]">
                {project.title}
              </h1>

              <p className="text-[#475569] text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-xl">
                {project.summary} Engineered for high-throughput counters, live multi-warehouse sync, and automated tax compliance.
              </p>

              {/* Primary Call to Action Button & Trust Line */}
              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#5227FF] hover:bg-[#4318FF] text-white text-sm font-bold tracking-wider uppercase rounded-full transition-all shadow-md hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#5227FF]"
                  >
                    <span>Discuss Similar System</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="#why-system"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#1E293B] border border-[#CBD5E1] text-sm font-semibold tracking-wider rounded-full transition-all"
                  >
                    <span>View Architecture</span>
                  </Link>
                </div>

                <p className="text-xs text-[#64748B] font-mono">
                  Production Deployed &bull; 99.99% Reliability SLA &bull; Tailored to Your Stack
                </p>
              </div>

              {/* Quick Metrics Bar in Hero */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[#E2E8F0] max-w-lg">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="space-y-0.5">
                      <p className="text-lg sm:text-xl font-bold font-mono text-[#0F172A]">
                        {m.value}
                      </p>
                      <p className="text-[11px] font-mono text-[#64748B] uppercase">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Clean Visual Card (Matching Kitchen.co Hero Card Image 1) */}
            <div className="lg:col-span-6 flex justify-center items-center relative">
              <div className="relative w-full aspect-4/3 max-w-[540px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 bg-[#F8FAFC] group flex items-center justify-center p-3 sm:p-5">
                <Image
                  src={heroImageSrc}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-contain p-2 transition-transform duration-700 group-hover:scale-105"
                />

                {/* Floating Micro Badge: Real-time scan */}
                <div className="absolute top-4 left-4 z-20 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-200 shadow-md text-xs font-mono font-semibold text-[#0F172A] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Sub-80ms Checkout Engine</span>
                </div>

                {/* Floating Micro Badge: Live Sync */}
                <div className="absolute bottom-4 right-4 z-20 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-200 shadow-md text-xs font-mono font-semibold text-[#5227FF] flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 text-[#5227FF]" />
                  <span>Multi-Warehouse Mesh</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. CORE STACK / PRODUCTION TECHNOLOGY NODE MATRIX (LOGO LOOP)
      ======================================================== */}
      <ProjectTechLoop technologies={project.technologies} />

      {/* ========================================================
          3. WHY SYSTEM / BENEFIT GRID (MATCHING REFERENCE IMAGE 2)
      ======================================================== */}
      <section id="why-system" className="py-20 lg:py-28 bg-white border-b border-[#E2E8F0]">
        <div className="site-container">
          <div className="max-w-3xl mb-16 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#5227FF] font-semibold block">
              Why {project.title.split("™")[0]}™
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#0F172A] tracking-tight leading-tight">
              Achieve Greater Operational Efficiency &amp; Zero Downtime
            </h2>
            <p className="text-[#5A626A] text-base sm:text-lg font-light leading-relaxed">
              Streamline multi-lane cashier workflows, eliminate inventory discrepancy, and deliver an exceptional retail experience.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Graphic Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                  <span className="text-xs font-mono font-bold uppercase text-[#0F172A]">
                    Operational Impact Matrix
                  </span>
                  <span className="text-[11px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">
                    VERIFIED
                  </span>
                </div>

                <div className="space-y-4">
                  {project.verifiedOutcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-[#334155]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#E2E8F0]">
                  <p className="text-xs text-[#64748B] font-mono">
                    Client Context: {project.clientContext}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: 2x3 Benefit Points Grid (Matching Kitchen.co Image 2) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <h3 className="text-lg font-bold font-heading text-[#0F172A]">
                  Rapid Checkout Velocity
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Keyboard-driven cashier interface with sub-millisecond barcode lookup eliminates long counter queues.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold font-heading text-[#0F172A]">
                  Zero Stock Discrepancy
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Multi-warehouse inventory synchronization updates available quantities in real time on every bill generated.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold font-heading text-[#0F172A]">
                  Statutory Tax Invoicing
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Automated GST/VAT calculation, split taxes, and compliant thermal receipts generated with zero manual math.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold font-heading text-[#0F172A]">
                  Offline Resilience
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  IndexedDB local cache allows counters to continue billing smoothly during internet disruptions without data loss.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold font-heading text-[#0F172A]">
                  Shift Reconciliation
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Automated cash drawer balancing, cashier shift logs, and tamper-evident manager authorization PINs.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold font-heading text-[#0F172A]">
                  Live Executive Dashboard
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Monitor live store revenue, top-selling categories, and profit margins from your phone or central office.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. ALTERNATING FEATURE DEEP DIVES (MATCHING KITCHEN.CO IMAGES 4 & 5)
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-[#FAFAFC] border-b border-[#E2E8F0] space-y-24">
        <div className="site-container space-y-24">
          {/* Row 1: Left Text with Key Features Checklist, Right UI Mockup */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#5227FF] font-semibold block">
                Point of Sale Velocity
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] tracking-tight leading-tight">
                Keep Counter Checkout Lines Flowing Faster
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Designed for high-rush retail environments where every split second at the counter counts. Full keyboard shortcuts, quick-tender cash keys, and instant thermal receipt printing.
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0F172A]">
                  Key Capabilities:
                </h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-3 text-sm text-[#334155]">
                    <Check className="w-4 h-4 text-[#5227FF] shrink-0 mt-0.5" />
                    <span><strong>Keyboard-only checkout:</strong> Finalize transactions in under 5 keystrokes without touching a mouse.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-[#334155]">
                    <Check className="w-4 h-4 text-[#5227FF] shrink-0 mt-0.5" />
                    <span><strong>High-frequency barcode scanning:</strong> Continuous USB/Bluetooth scanner stream with instant product resolution.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-[#334155]">
                    <Check className="w-4 h-4 text-[#5227FF] shrink-0 mt-0.5" />
                    <span><strong>Direct thermal printing:</strong> Zero-delay ESC/POS printer hardware integration for 2-inch and 3-inch receipts.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right: Mockup Card */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-3xl border border-[#CBD5E1] p-6 sm:p-8 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                    <span className="ml-2 font-mono text-xs text-slate-500 font-semibold">Active Checkout #04</span>
                  </div>
                  <span className="font-mono text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">ONLINE</span>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl">
                    <span className="font-semibold text-slate-800">Organic Arabica Coffee (500g)</span>
                    <span className="font-mono font-bold text-slate-900">$18.50</span>
                  </div>
                  <div className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl">
                    <span className="font-semibold text-slate-800">Cold Pressed Virgin Olive Oil</span>
                    <span className="font-mono font-bold text-slate-900">$24.00</span>
                  </div>
                  <div className="flex justify-between items-center text-sm p-3 bg-slate-50 rounded-xl">
                    <span className="font-semibold text-slate-800">Organic Wildflower Honey (1kg)</span>
                    <span className="font-mono font-bold text-slate-900">$15.20</span>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-3 space-y-1.5 font-mono text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal:</span>
                    <span>$57.70</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Tax (GST 5%):</span>
                    <span>$2.88</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-slate-900 pt-1 border-t border-slate-100">
                    <span>Total Due:</span>
                    <span className="text-[#5227FF]">$60.58</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="w-full py-2.5 bg-emerald-500 text-white text-center font-mono text-xs font-bold rounded-xl tracking-wider uppercase">
                    Payment Received &bull; Receipt Printed
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Left UI Mockup, Right Text with Key Features Checklist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Mockup Card */}
            <div className="lg:col-span-6 lg:order-1 order-2">
              <div className="bg-white rounded-3xl border border-[#CBD5E1] p-6 sm:p-8 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="font-mono text-xs font-bold text-slate-700 uppercase">
                    Central Inventory Mesh Telemetry
                  </span>
                  <span className="font-mono text-xs text-[#5227FF] bg-[#F5F3FF] px-2 py-0.5 rounded font-bold">
                    3 DEPOTS SYNCED
                  </span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 bg-slate-50 rounded-xl space-y-1.5">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>Store Front Register Hub</span>
                      <span className="text-emerald-600">340 Units &bull; Normal</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full w-[70%]" />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl space-y-1.5">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>Central Warehouse Depot Alpha</span>
                      <span className="text-[#5227FF]">1,420 Units &bull; Optimal</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-[#5227FF] h-2 rounded-full w-[88%]" />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl space-y-1.5">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>Regional Distribution Depot Beta</span>
                      <span className="text-amber-600">45 Units &bull; Reorder Alert</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-amber-500 h-2 rounded-full w-[20%]" />
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-between items-center text-xs text-slate-500 font-mono">
                  <span>Auto-PO Triggered</span>
                  <span className="text-[#5227FF] font-bold">PO #4892 Dispatched</span>
                </div>
              </div>
            </div>

            {/* Right: Text with Key Features */}
            <div className="lg:col-span-6 lg:order-2 order-1 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#5227FF] font-semibold block">
                Warehouse &amp; Stock Sync
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] tracking-tight leading-tight">
                Real-Time Multi-Warehouse Inventory Mesh
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Eliminate out-of-stock surprises and manual inventory counts. Every cashier transaction updates inventory across all retail branches and regional fulfillment centers simultaneously.
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0F172A]">
                  Key Capabilities:
                </h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-3 text-sm text-[#334155]">
                    <Check className="w-4 h-4 text-[#5227FF] shrink-0 mt-0.5" />
                    <span><strong>Automated safety-stock alerts:</strong> Low-threshold warnings notify purchasing managers before shelves run empty.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-[#334155]">
                    <Check className="w-4 h-4 text-[#5227FF] shrink-0 mt-0.5" />
                    <span><strong>Inter-depot stock transfers:</strong> Log and track transfer manifests between stores with barcode receiving scan.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-[#334155]">
                    <Check className="w-4 h-4 text-[#5227FF] shrink-0 mt-0.5" />
                    <span><strong>Batch &amp; expiry management:</strong> First-In-First-Out (FIFO) batch rules ensure fresher inventory rotation.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. MID-PAGE COMMAND CENTER BANNER (MATCHING REFERENCE IMAGE 6)
      ======================================================== */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="site-container">
          <div className="relative rounded-3xl bg-[#0B132B] text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
            {/* Subtle glow */}
            <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#5227FF]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">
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

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-slate-100 text-[#0B132B] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-md hover:shadow-lg"
                  >
                    <span>Schedule Discovery</span>
                    <ArrowUpRight className="w-4 h-4 text-[#0B132B]" />
                  </Link>

                  <Link
                    href="/what-we-do"
                    className="inline-flex items-center gap-2 px-7 py-4 bg-transparent hover:bg-white/10 text-white border border-white/25 text-xs font-semibold uppercase tracking-wider rounded-full transition-all"
                  >
                    <span>Explore Platform</span>
                  </Link>
                </div>
              </div>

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

      {/* ========================================================
          6. CLEAN WHITE CLOSING CTA (MATCHING KITCHEN.CO REFERENCE IMAGE 7)
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-white border-t border-[#E2E8F0]">
        <div className="site-container max-w-3xl mx-auto text-center space-y-6">
          {/* Exact downloaded Kitchen.co illustration */}
          <div className="flex justify-center mb-2">
            <div className="relative w-48 h-36 sm:w-56 sm:h-44">
              <Image
                src="/images/illustration-cta.svg"
                alt="Get Started with Wolvexis Technologies"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#5227FF] font-semibold block">
              Get Started Today
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#0F172A] tracking-tight leading-tight">
              Change the way your business operates forever
            </h2>
            <p className="text-[#475569] text-base sm:text-lg font-light leading-relaxed max-w-xl mx-auto">
              Partner with Wolvexis Technologies to architect, deploy, and scale custom enterprise software engineered for your organization&apos;s exact requirements.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-9 py-4 bg-[#5227FF] hover:bg-[#4318FF] text-white text-sm font-bold tracking-wider uppercase rounded-full transition-all shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#5227FF]"
              >
                <span>Discuss Your Project — It&apos;s Free</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <p className="text-xs text-[#64748B] font-mono">
              No upfront commitment &bull; Technical discovery sprint &bull; Custom architecture blueprint
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. OTHER CASE STUDIES NAVIGATION
      ======================================================== */}
      <section className="py-16 bg-[#FAFAFC] border-t border-[#E2E8F0]">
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
                className="group block p-6 rounded-3xl bg-white border border-[#E2E8F0] hover:border-[#5227FF] hover:shadow-lg transition-all"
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
