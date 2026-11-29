"use client"

import { useState } from "react"
import { PROJECTS } from "@/lib/data/site-content"
import { ProjectCard } from "@/components/cards/project-card"
import { CtaBanner } from "@/components/sections/cta-banner"

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const categories = ["All", "Education & Facilities", "Organic Agriculture", "Culture & Regional", "Enterprise Systems"]

  const filteredProjects = selectedCategory === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => {
        if (selectedCategory === "Education & Facilities") return p.id === "aerolib-facility-suite"
        if (selectedCategory === "Organic Agriculture") return p.id === "agridirect-commerce"
        if (selectedCategory === "Culture & Regional") return p.id === "heritageconnect-archive"
        if (selectedCategory === "Enterprise Systems") return p.id === "omniretail-pos"
        return true
      })

  return (
    <div className="flex flex-col">
      {/* Editorial Hero */}
      <section className="bg-[#0B1F44] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="site-container relative z-10">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase font-mono tracking-widest text-[#D4AF6A]">
              Portfolio of Work
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight leading-tight">
              Engineering ideas into useful digital experiences.
            </h1>
            <p className="text-white/85 text-lg sm:text-xl font-light leading-relaxed">
              Explore authentic software platforms built to solve real operational, agricultural, educational,
              and community challenges with high scalability.
            </p>
          </div>
        </div>
      </section>

      {/* Filtering Bar */}
      <section className="bg-[#F5F7FA] border-b border-[#E2E6EB] py-6 sticky top-[60px] z-30">
        <div className="site-container flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-bold transition-colors rounded-none ${
                  selectedCategory === cat
                    ? "bg-[#0B1F44] text-white"
                    : "bg-white text-[#5A626A] hover:text-[#17191B] border border-[#E2E6EB]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="text-xs text-[#5A626A] font-mono">
            Showing {filteredProjects.length} case study{filteredProjects.length !== 1 ? "ies" : ""}
          </span>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        headline="Have an engineering initiative in mind?"
        subline="Let's review technical feasibility, architectural parameters, and implementation blueprints."
        buttonText="Discuss Your Project"
      />
    </div>
  )
}
