"use client"

import React, { useEffect, useState } from "react"
import { ParticleText } from "@/components/ui/particle-text"
import { ArrowRight, Sparkles } from "lucide-react"

const STORAGE_KEY = "wolvexis_intro_seen"

export function IntroOverlay() {
  const [mounted, setMounted] = useState(false)
  const [show, setShow] = useState(false)
  const [fadingOut, setFadingOut] = useState(false)
  const [particlesDone, setParticlesDone] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setMounted(true)
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)

    try {
      const hasSeen = sessionStorage.getItem(STORAGE_KEY)
      if (!hasSeen) {
        setShow(true)

        // Smoothly fade in badge and tagline after particle assembly settles
        const particlesTimer = setTimeout(() => {
          setParticlesDone(true)
        }, 1750)

        // Auto-dismiss after 5.2 seconds
        const dismissTimer = setTimeout(() => {
          handleDismiss()
        }, 5200)

        return () => {
          clearTimeout(particlesTimer)
          clearTimeout(dismissTimer)
          window.removeEventListener("resize", checkMobile)
        }
      }
    } catch {
      // sessionStorage not available (e.g. restricted browsing mode)
    }

    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleDismiss = () => {
    setFadingOut(true)
    try {
      sessionStorage.setItem(STORAGE_KEY, "true")
    } catch {}
    setTimeout(() => {
      setShow(false)
    }, 700)
  }

  if (!mounted || !show) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-[#070A11] select-none transition-opacity duration-700 px-4 py-8 sm:py-12 overflow-hidden ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Wolvexis Technologies"
      onClick={handleDismiss}
    >
      {/* Background ambient glowing gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] md:w-[750px] h-[300px] sm:h-[400px] bg-gradient-to-r from-[#5227FF]/25 via-[#FF9FFC]/20 to-[#5227FF]/25 rounded-full blur-[90px] sm:blur-[140px]" />
      </div>

      {/* Top Brand Badge — Proportional, no negative margins */}
      <div
        className={`relative z-10 text-center transition-all duration-700 ease-out transform ${
          particlesDone
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/90 text-xs font-mono tracking-wider uppercase backdrop-blur-md shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#FF9FFC]" />
          <span>Independent Technology Enterprise</span>
        </div>
      </div>

      {/* Main Center Area: Particle Text + Subtitle + Tagline */}
      <div className="relative z-10 w-full max-w-5xl flex-1 flex flex-col items-center justify-center my-auto px-2">
        <div className="w-full h-[180px] sm:h-[260px] md:h-[340px] flex items-center justify-center">
          <ParticleText
            text={isMobile ? "WOLVEXIS" : "Wolvexis Technologies"}
            particleSize={isMobile ? 1.8 : 2.2}
            density={isMobile ? 3.6 : 3.2}
            color="#FFFFFF"
            highlightColor="#FF9FFC"
            highlightMode="motion"
            shape="circle"
            intro="gather"
            scatter={140}
            gatherDuration={1400}
            stagger={300}
            clickBurst={true}
            burstStrength={1.2}
            pointerRepel={30}
            repelRadius={90}
            idleDrift={0.4}
            trigger="mount"
            fontSize={isMobile ? "clamp(2rem, 9vw, 3rem)" : "clamp(2.4rem, 5.2vw, 4.4rem)"}
            fontWeight={800}
            glow={true}
            className="w-full h-full drop-shadow-[0_4px_24px_rgba(255,255,255,0.4)]"
          />
        </div>

        {/* Sub-Brand on Mobile */}
        {isMobile && (
          <div
            className={`text-center mt-1 transition-all duration-700 ease-out delay-100 transform ${
              particlesDone
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-2 pointer-events-none"
            }`}
          >
            <p className="text-[11px] font-mono font-bold tracking-[0.3em] uppercase text-white/80">
              TECHNOLOGIES
            </p>
          </div>
        )}

        {/* Tagline Entrance */}
        <div
          className={`text-center px-4 mt-4 sm:mt-6 transition-all duration-700 ease-out delay-150 transform ${
            particlesDone
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3 pointer-events-none"
          }`}
        >
          <div className="h-px w-24 sm:w-36 mx-auto mb-3 sm:mb-4 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <p className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.2em] uppercase text-white/90">
            Engineering Tomorrow. Together.
          </p>
        </div>
      </div>

      {/* Bottom Area: Skip / Enter Site Button */}
      <div
        className={`relative z-10 text-center transition-all duration-700 ease-out delay-200 transform ${
          particlesDone
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleDismiss()
          }}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md transition-all duration-200 shadow-xl group cursor-pointer"
        >
          <span>Enter Site</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#FF9FFC]" />
        </button>
      </div>
    </div>
  )
}

export default IntroOverlay
