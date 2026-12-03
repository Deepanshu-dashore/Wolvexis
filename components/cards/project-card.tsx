import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, CheckCircle2, Cpu, Activity, ExternalLink } from "lucide-react"
import type { ProjectItem } from "@/lib/data/site-content"

interface ProjectCardProps {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group bg-white rounded-2xl border border-[#E2E6EB] hover:border-[#2563EB]/40 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full">
      {/* Interactive Platform Mockup Chrome Bar */}
      <div className="bg-[#0B132B] px-4 py-2.5 flex items-center justify-between border-b border-white/10 text-white select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
          <span className="ml-2 font-mono text-[11px] text-white/50 tracking-wide hidden sm:inline-block">
            {project.slugUrl || `system.wolvexis.io/${project.id}`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 font-medium">
            {project.liveBadge || "Verified Production"}
          </span>
        </div>
      </div>

      {/* Project Visual Showcase with Live Metric Scrim */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#0A0D14]">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.category} software case study by Wolvexis Technologies`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
          className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
        />

        {/* Dark Vignette Overlay for Crisp Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/30 to-transparent pointer-events-none" />

        {/* Top Left: Category Pill */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center gap-1.5 bg-[#0B1F44]/90 backdrop-blur-md text-white text-[11px] font-mono font-medium tracking-wider uppercase px-3 py-1 rounded-full border border-white/15 shadow-sm">
            <Cpu className="w-3 h-3 text-[#D4AF6A]" />
            <span>{project.category}</span>
          </span>
        </div>

        {/* Bottom Operational Metrics HUD Overlay */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="absolute bottom-3 inset-x-3 z-10 bg-black/60 backdrop-blur-md border border-white/15 rounded-xl p-2.5 text-white flex items-center justify-between gap-2 shadow-lg">
            {project.metrics.slice(0, 3).map((metric) => (
              <div key={metric.label} className="flex-1 text-center px-1 border-r border-white/10 last:border-0">
                <p className="text-[10px] font-mono uppercase tracking-wider text-white/60">
                  {metric.label}
                </p>
                <p className="text-xs sm:text-sm font-bold text-white tracking-tight">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Project Body & Metadata */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-mono text-[#5227FF] tracking-wide uppercase font-semibold">
              Client Context: {project.clientContext}
            </p>
          </div>

          <h3 className="text-2xl font-bold font-heading text-[#0A0D14] tracking-tight group-hover:text-[#5227FF] transition-colors leading-snug">
            <Link href={project.href} className="inline-flex items-center gap-2">
              <span>{project.title}</span>
            </Link>
          </h3>

          <p className="text-sm text-[#4B5563] leading-relaxed font-normal">
            {project.summary}
          </p>

          {/* Architecture Highlights Bullets */}
          {project.architectureHighlights && project.architectureHighlights.length > 0 && (
            <div className="pt-2 space-y-1.5 border-t border-[#F0F2F5]">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#9CA3AF] font-bold block">
                Engineering Highlights
              </span>
              <ul className="space-y-1 text-xs text-[#374151]">
                {project.architectureHighlights.slice(0, 2).map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Modern Monospace Tech Stack Badges */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono bg-[#F8FAFC] text-[#334155] px-2.5 py-1 rounded-md border border-[#E2E8F0] font-medium"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="text-[11px] font-mono text-[#94A3B8] px-1 py-1">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* Action Bar */}
        <div className="pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2">
          <Link
            href={project.href}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#0B1F44] group-hover:text-[#5227FF] transition-colors"
          >
            <span>View Full Case Study</span>
            <ArrowUpRight className="w-4 h-4 text-[#5227FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            href={project.href}
            className="text-[11px] font-mono text-[#6B7280] hover:text-[#0B1F44] flex items-center gap-1 transition-colors"
          >
            <span>System Specs</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
