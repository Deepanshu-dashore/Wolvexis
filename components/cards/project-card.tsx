import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { ProjectItem } from "@/lib/data/site-content"

interface ProjectCardProps {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group bg-white border border-[#E2E6EB] overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-lg hover:border-[#0B1F44]/40">
      {/* Project Image */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#F5F7FA]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-[#0B1F44]/90 backdrop-blur-xs text-white text-[11px] font-semibold tracking-wider uppercase px-3 py-1">
          {project.category}
        </div>
      </div>

      {/* Project Info */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <h3 className="text-2xl font-bold font-heading text-[#17191B] group-hover:text-[#0B1F44] transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-[#5A626A] italic">
            {project.clientContext}
          </p>
          <p className="text-sm text-[#17191B]/80 leading-relaxed">
            {project.summary}
          </p>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-1.5 pt-3">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono bg-[#F5F7FA] text-[#0B1F44] px-2 py-0.5 border border-[#E2E6EB]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="text-[11px] font-mono text-[#5A626A] px-1 py-0.5">
                +{project.technologies.length - 4} more
              </span>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-[#E2E6EB] mt-6">
          <Link
            href={project.href}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#0B1F44] group-hover:text-[#2563EB] transition-colors"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
