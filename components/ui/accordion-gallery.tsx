"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { ProjectItem } from "@/lib/data/site-content"

export interface AccordionGalleryProps {
  items: ProjectItem[]
  className?: string
}

export function AccordionGallery({ items, className = "" }: AccordionGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0)

  return (
    <div className={`w-full ${className}`}>
      {/* Desktop Horizontal Accordion */}
      <div className="hidden md:flex w-full h-[460px] lg:h-[500px] gap-3 lg:gap-4 overflow-hidden select-none">
        {items.map((item, index) => {
          const isActive = activeIndex === index
          const padIndex = String(index + 1).padStart(2, "0")

          return (
            <div
              key={item.id}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              className={`relative h-full rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ease-out border ${
                isActive
                  ? "flex-[4] shadow-xl border-[#5227FF]/40"
                  : "flex-1 hover:flex-[1.1] shadow-xs border-[#E2E8F0]"
              }`}
            >
              {/* Background Project Image */}
              <Image
                src={item.image}
                alt={`${item.title} — Wolvexis Technologies visual showcase`}
                fill
                sizes="(max-width: 1200px) 75vw, 60vw"
                className={`object-cover transition-all duration-700 ease-out ${
                  isActive ? "scale-105" : "scale-100 grayscale-[40%]"
                }`}
              />

              {/* Scrim Overlay */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? "bg-gradient-to-t from-[#06080F]/90 via-[#06080F]/30 to-transparent"
                    : "bg-[#06080F]/65 hover:bg-[#06080F]/45"
                }`}
              />

              {/* Collapsed State: Number Only, NO Unnecessary Containers or Text */}
              <div
                className={`absolute top-5 left-5 z-10 transition-opacity duration-300 pointer-events-none ${
                  isActive ? "opacity-0" : "opacity-100"
                }`}
              >
                <span className="font-mono text-xs font-bold text-white/70">
                  {padIndex}
                </span>
              </div>

              {/* Active State: Clean Project Info Directly on Scrim (No Nested Containers) */}
              <div
                className={`absolute inset-x-0 bottom-0 p-5 md:p-6 lg:p-10 z-20 text-white transition-all duration-400 ${
                  isActive
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible pointer-events-none translate-y-3"
                }`}
              >
                <div className="space-y-1.5 sm:space-y-2 max-w-xl">
                  <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#D4AF6A] font-semibold line-clamp-1">
                    {item.category} • {item.clientContext}
                  </p>

                  <h3 className="text-xl sm:text-2xl lg:text-4xl font-bold font-heading text-white tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <div className="pt-1.5 sm:pt-2">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold text-white hover:text-[#FF9FFC] transition-colors"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-4 h-4 text-[#FF9FFC]" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Mobile Vertical Accordion */}
      <div className="md:hidden flex flex-col gap-3 w-full select-none">
        {items.map((item, index) => {
          const isActive = activeIndex === index
          const padIndex = String(index + 1).padStart(2, "0")

          return (
            <div
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 ease-out border ${
                isActive
                  ? "h-[290px] sm:h-[320px] shadow-lg border-[#5227FF]/40"
                  : "h-[64px] sm:h-[70px] shadow-xs border-[#E2E8F0]"
              }`}
            >
              {/* Background Image */}
              <Image
                src={item.image}
                alt={`${item.title} — Wolvexis Technologies visual showcase`}
                fill
                sizes="100vw"
                className={`object-cover transition-transform duration-500 ${
                  isActive ? "scale-105" : "scale-100 grayscale-[40%]"
                }`}
              />

              {/* Dark Gradient */}
              <div
                className={`absolute inset-0 transition-opacity duration-300 ${
                  isActive
                    ? "bg-gradient-to-t from-[#06080F]/90 via-[#06080F]/40 to-transparent"
                    : "bg-[#06080F]/70"
                }`}
              />

              {/* Collapsed State: Simple One-Line Info */}
              <div
                className={`absolute inset-0 px-5 flex items-center justify-between text-white z-10 transition-opacity duration-300 ${
                  isActive ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-white/50">
                    {padIndex}
                  </span>
                  <p className="font-heading font-bold text-sm text-white">
                    {item.title}
                  </p>
                </div>
              </div>

              {/* Active State: Clean Content Directly on Bottom */}
              <div
                className={`absolute inset-x-0 bottom-0 p-5 z-20 text-white transition-all duration-300 ${
                  isActive ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
                }`}
              >
                <p className="text-[10px] font-mono text-[#D4AF6A] uppercase font-semibold">
                  {item.category}
                </p>
                <h3 className="text-xl font-bold font-heading text-white mt-0.5">
                  {item.title}
                </h3>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#FF9FFC] font-semibold mt-3"
                >
                  <span>Explore Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AccordionGallery
