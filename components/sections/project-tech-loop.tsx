"use client"

import React, { useMemo } from "react"
import LogoLoop, { LogoItem } from "@/components/ui/logo-loop"

// Technology SVG Node definitions
const TECH_NODES_MAP: Record<string, { node: React.ReactNode; title: string; hoverColor: string }> = {
  "React 19": {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#61DAFB]" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="2" />
          <path d="M12 4.5C7.3 4.5 3.5 7.8 3.5 12s3.8 7.5 8.5 7.5 8.5-3.3 8.5-7.5-3.8-7.5-8.5-7.5zm0 13c-3.6 0-6.5-2.5-6.5-5.5S8.4 6.5 12 6.5s6.5 2.5 6.5 5.5-2.9 5.5-6.5 5.5z" opacity="0.3" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">React 19</span>
      </div>
    ),
    title: "React 19",
    hoverColor: "#61DAFB",
  },
  React: {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#61DAFB]" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="2" />
          <path d="M12 4.5C7.3 4.5 3.5 7.8 3.5 12s3.8 7.5 8.5 7.5 8.5-3.3 8.5-7.5-3.8-7.5-8.5-7.5zm0 13c-3.6 0-6.5-2.5-6.5-5.5S8.4 6.5 12 6.5s6.5 2.5 6.5 5.5-2.9 5.5-6.5 5.5z" opacity="0.3" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">React</span>
      </div>
    ),
    title: "React",
    hoverColor: "#61DAFB",
  },
  TypeScript: {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#3178C6]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.9 21.4L12 24l-8.6-2.6L1.5 0zm17.3 5.4H5.2l.3 3.6h12.9l-.3 3.5H9.1l.2 2.5h8.6l-.5 5.3-5.4 1.5-5.4-1.5-.3-3.6H4l.6 5.8 7.4 2.1 7.4-2.1.8-10.7z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">TypeScript</span>
      </div>
    ),
    title: "TypeScript",
    hoverColor: "#3178C6",
  },
  "Next.js": {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#0F172A]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.66 0C19.4 0 20 .6 20 1.34v21.32c0 .74-.6 1.34-1.34 1.34H5.34C4.6 24 4 23.4 4 22.66V1.34C4 .6 4.6 0 5.34 0h13.32zm-7.61 14.12l-3.32-5.46H6.1v6.68h1.49v-4.99l3.05 4.99h1.61v-6.68h-1.49v5.46h.29zm6.65-4.47h-3.41v1.65h3.19v1.27h-3.19v1.31h3.41v1.27h-4.9V8.38h4.9v1.27z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">Next.js</span>
      </div>
    ),
    title: "Next.js",
    hoverColor: "#0F172A",
  },
  "Next.js 16": {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#0F172A]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.66 0C19.4 0 20 .6 20 1.34v21.32c0 .74-.6 1.34-1.34 1.34H5.34C4.6 24 4 23.4 4 22.66V1.34C4 .6 4.6 0 5.34 0h13.32zm-7.61 14.12l-3.32-5.46H6.1v6.68h1.49v-4.99l3.05 4.99h1.61v-6.68h-1.49v5.46h.29zm6.65-4.47h-3.41v1.65h3.19v1.27h-3.19v1.31h3.41v1.27h-4.9V8.38h4.9v1.27z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">Next.js 16</span>
      </div>
    ),
    title: "Next.js 16",
    hoverColor: "#0F172A",
  },
  "Node.js": {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#339933]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l9.5 5.5v11L12 24l-9.5-5.5v-11L12 2zm0 2.3L4.5 8.6v8.8L12 21.7l7.5-4.3V8.6L12 4.3zM12 9a3 3 0 110 6 3 3 0 010-6z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">Node.js</span>
      </div>
    ),
    title: "Node.js",
    hoverColor: "#339933",
  },
  Electron: {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#47848F]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(30 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(-30 12 12)" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">Electron Core</span>
      </div>
    ),
    title: "Electron",
    hoverColor: "#47848F",
  },
  PostgreSQL: {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#336791]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.93V18h-2v-1.07c-2.3-.4-4-2.13-4-4.43h2c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5c0-1.16-.76-2.13-1.83-2.42l-1.42-.39C9.28 9.3 8 7.79 8 6c0-2.3 1.7-4.03 4-4.43V0h2v1.57c2.3.4 4 2.13 4 4.43h-2c0-1.38-1.12-2.5-2.5-2.5S11 4.62 11 6c0 1.16.76 2.13 1.83 2.42l1.42.39C15.72 9.2 17 10.71 17 12.5c0 2.3-1.7 4.03-4 4.43z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">PostgreSQL</span>
      </div>
    ),
    title: "PostgreSQL",
    hoverColor: "#336791",
  },
  "Tailwind CSS": {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#06B6D4]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.335 6.182 14.974 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.335 13.382 8.974 12 6.001 12z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">Tailwind CSS</span>
      </div>
    ),
    title: "Tailwind CSS",
    hoverColor: "#06B6D4",
  },
  Python: {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#3776AB]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.9 0C5.9 0 5.4 2.6 5.4 2.6l.01 2.7h6.6v.9H3.7S0 5.7 0 11.8c0 6.1 3.2 5.9 3.2 5.9h1.9v-2.7c0-3.1 2.6-2.9 2.6-2.9h6.4s2.5.1 2.5-2.5V2.6S16.9 0 11.9 0zm-3 1.8c.6 0 1.1.5 1.1 1.1s-.5 1.1-1.1 1.1-1.1-.5-1.1-1.1.5-1.1 1.1-1.1zM12.1 24c6 0 6.5-2.6 6.5-2.6l-.01-2.7h-6.6v-.9h8.3s3.7.5 3.7-5.6c0-6.1-3.2-5.9-3.2-5.9h-1.9v2.7c0 3.1-2.6 2.9-2.6 2.9H9.9s-2.5-.1-2.5 2.5v6.9s-.3 2.6 4.7 2.6zm3-1.8c-.6 0-1.1-.5-1.1-1.1s.5-1.1 1.1-1.1 1.1.5 1.1 1.1-.5 1.1-1.1 1.1z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">Python Core</span>
      </div>
    ),
    title: "Python",
    hoverColor: "#3776AB",
  },
  Docker: {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#2496ED]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.98 11.08h1.99v1.98h-1.99zm-2.98 0h1.99v1.98H11zm-2.99 0h1.99v1.98H8.01zm-2.99 0h1.99v1.98H5.02zm5.97-2.98h1.99v1.98H11zm-2.99 0h1.99v1.98H8.01zm-2.99 0h1.99v1.98H5.02zm8.96 0h1.99v1.98h-1.99zm-2.99-2.98h1.99v1.98H11zm12.96 8.94c-.45-.3-1.57-.45-2.52-.37-.15-.75-.6-1.5-1.2-1.95l-.6.45c.45.45.75 1.05.9 1.65-.9.3-2.4.45-3.6-.3-.3-.15-.6-.15-.9-.15H.97c-.3 0-.6.15-.9.45-.15.45.15.9.6.9 1.2.15 2.1.45 2.7 1.05.6.6.9 1.35.9 2.25 0 2.85 2.55 5.1 7.2 5.1 4.5 0 7.8-2.1 8.7-5.7 1.5 0 3-.6 3.75-1.95.3-.45.3-.9.15-1.35z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">Docker</span>
      </div>
    ),
    title: "Docker",
    hoverColor: "#2496ED",
  },
  Redis: {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#DC382D]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.5 7.5L12 2 2.5 7.5 12 13l9.5-5.5zm0 4.5L12 17.5 2.5 12v3.5L12 21l9.5-5.5V12z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">Redis Cache</span>
      </div>
    ),
    title: "Redis",
    hoverColor: "#DC382D",
  },
  "AWS Cloud": {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#FF9900]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8.2 12.8c-.8 0-1.4.3-1.9.9l-.1-.8H4.6v8.9h1.7v-4.7c.4.6 1 1 1.8 1 1.8 0 3.2-1.4 3.2-3.7 0-2.3-1.4-3.6-3.1-3.6zm-.2 5.9c-.9 0-1.6-.7-1.6-2.2 0-1.5.7-2.2 1.6-2.2s1.6.7 1.6 2.2c0 1.5-.7 2.2-1.6 2.2zm11.9-5.9c-1 0-1.9.5-2.3 1.3V8.8h-1.7v10h1.7v-4.4c0-1.6.8-2.3 1.9-2.3.9 0 1.4.5 1.4 1.5v5.2h1.7v-5.6c0-1.8-1-2.9-2.7-2.9zM1.9 14.5l14.2-8.2c.4-.2.8-.2 1.2 0l4.8 2.8c.4.2.6.6.6 1v11.8c0 .4-.2.8-.6 1l-4.8 2.8c-.4.2-.8.2-1.2 0L1.9 17.5c-.4-.2-.6-.6-.6-1v-1c0-.4.2-.8.6-1z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">AWS Cloud</span>
      </div>
    ),
    title: "AWS Cloud",
    hoverColor: "#FF9900",
  },
  "AWS / GCP": {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#FF9900]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">AWS / GCP Infrastructure</span>
      </div>
    ),
    title: "AWS / GCP",
    hoverColor: "#FF9900",
  },
  Kubernetes: {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#326CE5]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L1.6 6v12L12 24l10.4-6V6L12 0zm0 2.3l8.4 4.8-2.6 1.5L12 5.3 6.2 8.6 3.6 7.1 12 2.3zm-8.4 6.3l2.6 1.5v6.5l-2.6-1.5V8.6zm4.6 7.6v-6.5l3.8 2.2v6.5l-3.8-2.2zm5.6 2.2v-6.5l3.8-2.2v6.5l-3.8 2.2zm4.6-3.7V8.2l2.6-1.5v6.5l-2.6 1.5z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">Kubernetes</span>
      </div>
    ),
    title: "Kubernetes",
    hoverColor: "#326CE5",
  },
  "REST APIs": {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#5227FF]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">REST Engine</span>
      </div>
    ),
    title: "REST APIs",
    hoverColor: "#5227FF",
  },
  WebSockets: {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#06B6D4]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">WebSockets Sync</span>
      </div>
    ),
    title: "WebSockets",
    hoverColor: "#06B6D4",
  },
  GraphQL: {
    node: (
      <div className="flex items-center gap-2.5">
        <svg className="w-5 h-5 shrink-0 text-[#E10098]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2zm0 2.31L4.84 8v8l7.16 4.13L19.16 16V8L12 4.31z" />
        </svg>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">GraphQL API</span>
      </div>
    ),
    title: "GraphQL",
    hoverColor: "#E10098",
  },
}

// Fallback generator for generic technologies
function createGenericNode(name: string): LogoItem {
  return {
    node: (
      <div className="flex items-center gap-2.5">
        <div className="w-5 h-5 rounded-md bg-[#5227FF]/10 text-[#5227FF] flex items-center justify-center font-mono text-[10px] font-bold">
          {name.slice(0, 2).toUpperCase()}
        </div>
        <span className="font-semibold text-sm tracking-tight text-[#0F172A]">{name}</span>
      </div>
    ),
    title: name,
    hoverColor: "#5227FF",
  }
}

interface ProjectTechLoopProps {
  technologies?: string[]
}

export function ProjectTechLoop({ technologies = [] }: ProjectTechLoopProps) {
  const logos: LogoItem[] = useMemo(() => {
    const items: LogoItem[] = []
    const seen = new Set<string>()

    // 1. Add project-specific technologies first
    for (const tech of technologies) {
      if (seen.has(tech)) continue
      seen.add(tech)

      if (TECH_NODES_MAP[tech]) {
        items.push(TECH_NODES_MAP[tech])
      } else {
        items.push(createGenericNode(tech))
      }
    }

    // 2. Add companion stack elements if project has fewer than 8 items to ensure smooth infinite loop
    const companions = [
      "TypeScript",
      "Next.js 16",
      "PostgreSQL",
      "Docker",
      "Redis",
      "Node.js",
      "AWS Cloud",
      "Kubernetes",
    ]

    for (const comp of companions) {
      if (items.length >= 8) break
      if (!seen.has(comp) && TECH_NODES_MAP[comp]) {
        seen.add(comp)
        items.push(TECH_NODES_MAP[comp])
      }
    }

    return items
  }, [technologies])

  return (
    <section className="relative w-full bg-[#FAF9F6] border-b border-[#E2E6EB] py-12 overflow-hidden z-20">
      {/* Centered Heading — Matching requested Core Stack / Production Technology Node Matrix */}
      <div className="site-container text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5227FF]/10 text-[#5227FF] text-xs font-mono font-bold uppercase tracking-wider mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#5227FF] animate-pulse" />
          Core Stack
        </div>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold font-heading text-[#0F172A] tracking-tight">
          Production Technology Node Matrix
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#5A626A] max-w-xl mx-auto">
          Low-latency runtime environments, ACID database engines, and resilient cloud primitives.
        </p>
      </div>

      {/* Dashed Border Node Grid Container — Exact match to hero loop */}
      <div className="w-full border-t border-b border-dashed border-[#D1D5DB] bg-white">
        <LogoLoop
          logos={logos}
          speed={55}
          direction="left"
          logoHeight={24}
          gap={0}
          scaleOnHover={false}
          hoverSpeed={0}
          fadeOut={true}
          fadeOutWidth={0.08}
          labels="none"
          ariaLabel="Core Stack Production Technology Node Matrix"
          className="text-[#5A626A]"
          renderItem={(item) => (
            <div className="flex items-center justify-center px-10 py-7 min-w-[210px] h-[92px] border-r border-dashed border-[#D1D5DB] transition-all duration-200 group hover:bg-[#FAF9F6] cursor-default">
              <div className="text-[#4B5563] group-hover:text-[#0F172A] opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200">
                {"node" in item ? item.node : <span>{item.title}</span>}
              </div>
            </div>
          )}
        />
      </div>
    </section>
  )
}

export default ProjectTechLoop
