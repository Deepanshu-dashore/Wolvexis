"use client"

import { useEffect, useRef, ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function FadeReveal({ children, className = "", delay = 0, y = 24 }: RevealProps) {
  const elRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = elRef.current
    if (!el) return

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mediaQuery.matches) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      )
    }, elRef)

    // Refresh triggers to ensure correct layout calculations
    ScrollTrigger.refresh()

    return () => ctx.revert()
  }, [delay, y])

  return (
    <div ref={elRef} className={className}>
      {children}
    </div>
  )
}
