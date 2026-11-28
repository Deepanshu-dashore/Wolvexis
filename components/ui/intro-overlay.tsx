"use client"

import React, { useEffect, useState } from "react"
import { ParticleText } from "@/components/ui/particle-text"
import { ArrowRight, Sparkles } from "lucide-react"

const STORAGE_KEY = "wolvexis_intro_seen"

export function IntroOverlay() {
  const [mounted, setMounted] = useState(false)
  const [show, setShow] = useState(false)
  const [fadingOut, setFadingOut] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setMounted(true)
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)

    try {
      const hasSeen = localStorage.getItem(STORAGE_KEY)
      if (!hasSeen) {
        setShow(true)
        // Auto-dismiss after 4.5 seconds
        const timer = setTimeout(() => {
          handleDismiss()
        }, 4500)
        return () => {
          clearTimeout(timer)
          window.removeEventListener("resize", checkMobile)
        }
      }
    } catch {
      // LocalStorage not available (e.g. incognito)
    }

    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleDismiss = () => {
    setFadingOut(true)
    try {
      localStorage.setItem(STORAGE_KEY, "true")
    } catch {}
    setTimeout(() => {
      setShow(false)
    }, 700)
  }

  if (!mounted || !show) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#070A11] select-none transition-opacity duration-700 px-4 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Wolvexis Technologies"
      onClick={handleDismiss}
    >
      {/* Background ambient glowing gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[680px] h-[300px] sm:h-[400px] bg-gradient-to-r from-[#5227FF]/25 via-[#FF9FFC]/20 to-[#5227FF]/25 rounded-full blur-[100px] sm:blur-[140px]" />
      </div>

      {/* Brand Badge */}
      <div className="relative mb-4 sm:mb-6 animate-fade-in text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-mono tracking-widest uppercase text-white shadow-lg">
          <Sparkles className="w-3 h-3 text-[#FF9FFC] animate-pulse" />
          <span>Independent Technology Brand</span>
        </span>
      </div>

      {/* Main Particle Text Display - Responsive font size for phones & desktop */}
      <div className="relative w-full max-w-4xl h-[240px] sm:h-[340px] flex items-center justify-center">
        <ParticleText
          text={isMobile ? "WOLVEXIS" : "Wolvexis Technologies"}
          particleSize={isMobile ? 2.0 : 2.4}
          density={isMobile ? 3.8 : 3.4}
          color="#FFFFFF"
          highlightColor="#FF9FFC"
          highlightMode="motion"
          shape="circle"
          intro="gather"
          scatter={160}
          gatherDuration={1500}
          stagger={350}
          clickBurst={true}
          burstStrength={1.2}
          pointerRepel={35}
          repelRadius={100}
          idleDrift={0.5}
          trigger="mount"
          fontSize={isMobile ? "clamp(2.5rem, 11vw, 3.8rem)" : "clamp(2.6rem, 6.2vw, 5.2rem)"}
          fontWeight={800}
          fontFamily="var(--font-heading), 'Plus Jakarta Sans', sans-serif"
          glow={true}
          className="w-full h-full drop-shadow-[0_4px_24px_rgba(255,255,255,0.45)]"
        />
      </div>

      {/* Sub-Brand on Mobile for completeness */}
      {isMobile && (
        <div className="relative -mt-6 mb-2 animate-fade-in text-center">
          <p className="text-xs font-mono font-bold tracking-[0.3em] uppercase text-white/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            TECHNOLOGIES
          </p>
        </div>
      )}

      {/* Tagline entrance with crisp white text & shadow */}
      <div className="relative mt-2 sm:mt-4 text-center animate-fade-in px-4">
        <p className="text-xs sm:text-base font-semibold tracking-[0.2em] sm:tracking-[0.25em] uppercase text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          Engineering Tomorrow. Together.
        </p>
      </div>

      {/* Skip button at bottom */}
      <div className="absolute bottom-8 sm:bottom-12 inset-x-0 flex items-center justify-center">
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
