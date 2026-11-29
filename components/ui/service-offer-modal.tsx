"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { X, Cloud, Database, Cpu, Smartphone, ArrowRight, Sparkles } from "lucide-react"
import { SectionBadge } from "@/components/ui/section-badge"

const MODAL_STORAGE_KEY = "wolvexis_service_modal_seen"
const INTRO_STORAGE_KEY = "wolvexis_intro_seen"

export function ServiceOfferModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [illustrationError, setIllustrationError] = useState(false)

  useEffect(() => {
    try {
      const alreadySeen = localStorage.getItem(MODAL_STORAGE_KEY)
      if (alreadySeen === "true") {
        return
      }

      // Check if intro animation is running
      const introAlreadySeen = localStorage.getItem(INTRO_STORAGE_KEY)
      const delay = introAlreadySeen === "true" ? 1400 : 4800

      const timer = setTimeout(() => {
        setIsOpen(true)
      }, delay)

      return () => clearTimeout(timer)
    } catch {
      // Ignore if localStorage unavailable
    }
  }, [])

  const handleClose = () => {
    setIsClosing(true)
    try {
      localStorage.setItem(MODAL_STORAGE_KEY, "true")
    } catch {}
    setTimeout(() => {
      setIsOpen(false)
      setIsClosing(false)
    }, 350)
  }

  // Close on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className={`fixed inset-0 z-[9998] flex items-center justify-center p-4 sm:p-6 transition-all duration-300 ${
        isClosing ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Light/Medium Soft Backdrop */}
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Card — Clean White Theme */}
      <div
        className={`relative w-full max-w-3xl bg-white border border-[#E2E8F0] rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 transform ${
          isClosing ? "scale-95 translate-y-2 opacity-0" : "scale-100 translate-y-0 opacity-100"
        }`}
        style={{
          boxShadow: "0 25px 70px -15px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(226, 232, 240, 0.8)",
        }}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          type="button"
          aria-label="Close announcement modal"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#CBD5E1] flex items-center justify-center text-[#475569] hover:text-[#0F172A] transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#5227FF]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center p-6 sm:p-10 lg:p-12 gap-8">
          {/* Left Column: Heading, Subtitle & Action Buttons */}
          <div className="md:col-span-7 space-y-6">
            <SectionBadge
              label="Enterprise Systems & Capabilities"
              icon="sparkles"
              variant="tech-glow"
              pill
              uppercase={false}
              className="text-xs"
            />

            <div className="space-y-3">
              <h2
                id="service-modal-title"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#0F172A] tracking-tight leading-[1.12]"
              >
                Introducing <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5227FF] via-[#7C3AED] to-[#DB2777]">
                  Digital Twins &amp; Systems
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#475569] font-normal leading-relaxed">
                Transform complex workflows into autonomous, scalable digital architectures.
                From high-concurrency ERP engines to resilient cloud data meshes.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/what-we-do"
                onClick={handleClose}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-bold tracking-wider uppercase rounded-xl transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#5227FF]"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                onClick={handleClose}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] text-xs font-semibold tracking-wider uppercase rounded-xl transition-all shadow-xs"
              >
                <span>Consult Our Team</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Illustration Image or Isometric 3D Voxel Node Visual */}
          <div className="md:col-span-5 flex items-center justify-center relative min-h-[260px] sm:min-h-[290px]">
            {/* Ambient Soft Light Radial Tint */}
            <div className="absolute inset-0 bg-radial-[at_50%_50%] from-[#5227FF]/15 via-[#FF9FFC]/10 to-transparent blur-2xl pointer-events-none" />

            {!illustrationError ? (
              <div className="relative w-full aspect-square max-w-[300px] rounded-2xl overflow-hidden flex items-center justify-center shadow-xl border border-slate-100/80 group bg-white">
                <Image
                  src="/images/service-model-illustration.png"
                  alt="Wolvexis Service Model & Digital Architecture"
                  fill
                  sizes="(max-width: 768px) 260px, 300px"
                  className="object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                  onError={() => setIllustrationError(true)}
                  priority
                />
              </div>
            ) : (
              <div className="relative w-full aspect-square max-w-[280px] flex items-center justify-center">
                {/* Central Glowing 3D Isometric Voxel Cube SVG */}
                <svg
                  viewBox="0 0 320 320"
                  className="w-full h-full drop-shadow-[0_10px_30px_rgba(82,39,255,0.2)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Projection Rays connecting Core to 4 Corner Nodes */}
                  <line x1="160" y1="120" x2="48" y2="52" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="3 3" />
                  <line x1="160" y1="120" x2="272" y2="52" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="3 3" />
                  <line x1="160" y1="200" x2="48" y2="268" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="3 3" />
                  <line x1="160" y1="200" x2="272" y2="268" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="3 3" />

                  {/* Outer Wireframe Projection Box */}
                  <path
                    d="M160 85 L225 122 L225 198 L160 235 L95 198 L95 122 Z"
                    stroke="#5227FF"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                    opacity="0.35"
                  />

                  {/* Isometric Top Face Pixels (Vibrant Violet / Magenta) */}
                  <g transform="translate(160, 115)">
                    {[-30, -15, 0, 15, 30].map((dx, r) =>
                      [-20, -10, 0, 10, 20].map((dy, c) => (
                        <polygon
                          key={`top-${r}-${c}`}
                          points={`${dx},${dy} ${dx + 8},${dy - 4} ${dx + 16},${dy} ${dx + 8},${dy + 4}`}
                          fill={((r + c) % 3 === 0) ? "#C084FC" : ((r + c) % 2 === 0) ? "#818CF8" : "#6366F1"}
                          opacity={0.9}
                        />
                      ))
                    )}
                  </g>

                  {/* Isometric Left Face Pixels */}
                  <g transform="translate(115, 160)">
                    {[-24, -12, 0, 12, 24].map((dx, r) =>
                      [-24, -12, 0, 12, 24].map((dy, c) => (
                        <polygon
                          key={`left-${r}-${c}`}
                          points={`${dx},${dy} ${dx + 8},${dy + 4} ${dx + 8},${dy + 14} ${dx},${dy + 10}`}
                          fill={((r + c) % 3 === 0) ? "#4338CA" : ((r + c) % 2 === 0) ? "#3730A3" : "#312E81"}
                          opacity={0.92}
                        />
                      ))
                    )}
                  </g>

                  {/* Isometric Right Face Pixels (Pink/Magenta Accent) */}
                  <g transform="translate(175, 160)">
                    {[-24, -12, 0, 12, 24].map((dx, r) =>
                      [-24, -12, 0, 12, 24].map((dy, c) => (
                        <polygon
                          key={`right-${r}-${c}`}
                          points={`${dx},${dy} ${dx + 8},${dy - 4} ${dx + 8},${dy + 6} ${dx},${dy + 10}`}
                          fill={((r + c) % 4 === 0) ? "#F472B6" : ((r + c) % 2 === 0) ? "#EC4899" : "#DB2777"}
                          opacity={0.9}
                        />
                      ))
                    )}
                  </g>

                  {/* Central Sensor Eyes */}
                  <rect x="144" y="152" width="7" height="15" fill="#FFFFFF" rx="1.5" />
                  <rect x="168" y="152" width="7" height="15" fill="#FFFFFF" rx="1.5" />
                </svg>

                {/* Node 1: Top Left - CLOUD */}
                <div className="absolute -top-1 -left-2 flex flex-col items-center">
                  <span className="text-[9px] font-mono font-bold tracking-widest text-[#64748B] uppercase mb-1">
                    Cloud
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#CBD5E1] flex items-center justify-center text-[#0284C7] shadow-md">
                    <Cloud className="w-4 h-4" />
                  </div>
                </div>

                {/* Node 2: Top Right - SYSTEMS */}
                <div className="absolute -top-1 -right-2 flex flex-col items-center">
                  <span className="text-[9px] font-mono font-bold tracking-widest text-[#64748B] uppercase mb-1">
                    Systems
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#CBD5E1] flex items-center justify-center text-[#059669] shadow-md">
                    <Database className="w-4 h-4" />
                  </div>
                </div>

                {/* Node 3: Bottom Left - APPS */}
                <div className="absolute -bottom-1 -left-2 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#CBD5E1] flex items-center justify-center text-[#7C3AED] shadow-md">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-mono font-bold tracking-widest text-[#64748B] uppercase mt-1">
                    Apps
                  </span>
                </div>

                {/* Node 4: Bottom Right - AI CORE */}
                <div className="absolute -bottom-1 -right-2 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#CBD5E1] flex items-center justify-center text-[#D97706] shadow-md">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-mono font-bold tracking-widest text-[#64748B] uppercase mt-1">
                    AI Core
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceOfferModal
