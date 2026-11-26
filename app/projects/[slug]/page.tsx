import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, CheckCircle2, Cpu, ArrowUpRight } from "lucide-react"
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

  const otherProjects = PROJECTS.filter((p) => p.id !== project.id).slice(0, 2)

  return (
    <div className="flex flex-col">
      {/* Editorial Hero */}
      <section className="bg-[#0B1F44] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="site-container relative z-10">
          <div className="max-w-4xl space-y-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF6A] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Case Studies</span>
            </Link>

            <div className="inline-block bg-white/10 text-xs uppercase tracking-wider font-semibold px-3 py-1 text-white">
              {project.category}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight leading-tight">
              {project.title}
            </h1>

            <p className="text-white/85 text-lg sm:text-xl font-light leading-relaxed">
              {project.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Main Case Study Content */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Content Area */}
            <div className="lg:col-span-8 space-y-16">
              {/* Featured Project Visual */}
              <div className="relative aspect-16/9 w-full bg-[#F5F7FA] border border-[#E2E6EB] overflow-hidden shadow-sm">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover"
                />
              </div>

              {/* The Business Challenge */}
              <div className="space-y-4">
                <span className="text-xs font-mono text-[#D4AF6A] uppercase tracking-wider font-semibold">
                  01 / The Challenge
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[#17191B]">
                  Understanding the Operational Bottleneck
                </h2>
                <p className="text-base text-[#5A626A] leading-relaxed font-light">
                  {project.challenge}
                </p>
              </div>

              {/* The Solution */}
              <div className="space-y-4">
                <span className="text-xs font-mono text-[#D4AF6A] uppercase tracking-wider font-semibold">
                  02 / The Solution
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[#17191B]">
                  Architectural Approach &amp; Engineering
                </h2>
                <p className="text-base text-[#5A626A] leading-relaxed font-light">
                  {project.solution}
                </p>
              </div>

              {/* Core Features */}
              <div className="space-y-6">
                <span className="text-xs font-mono text-[#D4AF6A] uppercase tracking-wider font-semibold">
                  03 / System Capabilities
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[#17191B]">
                  Key Delivered Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="bg-[#F5F7FA] border border-[#E2E6EB] p-5 space-y-2"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0B1F44] shrink-0 mt-0.5" />
                        <span className="text-xs font-medium text-[#17191B] leading-relaxed">
                          {feature}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Outcomes */}
              <div className="bg-[#0B1F44] text-white p-8 sm:p-10 space-y-6">
                <span className="text-xs font-mono text-[#D4AF6A] uppercase tracking-widest font-semibold">
                  04 / Verified Impact
                </span>
                <h3 className="text-2xl font-heading font-semibold text-white">
                  Operational Results &amp; Value Delivered
                </h3>
                <ul className="space-y-3">
                  {project.verifiedOutcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3 text-sm text-white/90">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar: Meta & Technologies */}
            <div className="lg:col-span-4 space-y-8">
              {/* Project Snapshot Card */}
              <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-6 space-y-6">
                <h3 className="text-xs font-bold tracking-wider uppercase text-[#17191B]">
                  Project Overview
                </h3>

                <div className="space-y-4 text-xs">
                  <div>
                    <span className="text-[#5A626A] block font-mono">ENVIRONMENT / DOMAIN</span>
                    <span className="text-[#17191B] font-semibold text-sm mt-0.5 block">
                      {project.clientContext}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-[#E2E6EB]">
                    <span className="text-[#5A626A] block font-mono">SECTOR</span>
                    <span className="text-[#17191B] font-semibold text-sm mt-0.5 block">
                      {project.category}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-[#E2E6EB]">
                    <span className="text-[#5A626A] block font-mono">DELIVERY MODEL</span>
                    <span className="text-[#17191B] font-semibold text-sm mt-0.5 block">
                      Full-Cycle Product Engineering
                    </span>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="pt-4 border-t border-[#E2E6EB] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#17191B]">
                    <Cpu className="w-4 h-4 text-[#0B1F44]" />
                    <span>Technologies Used</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono bg-white border border-[#E2E6EB] text-[#0B1F44] px-2.5 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Related Projects */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5A626A]">
                  Other Case Studies
                </h4>
                <div className="space-y-3">
                  {otherProjects.map((p) => (
                    <Link
                      key={p.id}
                      href={p.href}
                      className="group block bg-white border border-[#E2E6EB] p-4 transition-all hover:border-[#0B1F44]"
                    >
                      <span className="text-xs font-bold text-[#0B1F44] group-hover:text-[#2563EB] flex items-center justify-between">
                        <span>{p.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
                      </span>
                      <p className="text-[11px] text-[#5A626A] mt-1 line-clamp-2">
                        {p.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        headline="Have a similar software initiative to develop?"
        subline="We can adapt our verified architectural patterns to solve your organization's exact requirements."
        buttonText="Discuss Your System Goals"
      />
    </div>
  )
}
