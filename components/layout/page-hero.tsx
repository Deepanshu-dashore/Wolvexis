'use client';

import React, { ReactNode } from 'react';
import { GhostFibers } from '@/components/ui/ghost-fibers';

export interface PageHeroProps {
  badge?: ReactNode;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
  className?: string;
  glowColor?: string;
  lineColor?: string;
  secondaryColor?: string;
}

export function PageHero({
  badge,
  title,
  description,
  children,
  className = '',
  glowColor = '#ffffff',
  lineColor = '#ffffff',
  secondaryColor = '#dcd0ff',
}: PageHeroProps) {
  return (
    <section className={`bg-[#0e041f] text-white py-24 lg:py-36 relative overflow-hidden min-h-[480px] flex items-center ${className}`}>
      {/* GhostFibers WebGL background (White glowing animation pattern over dark purple) */}
      <div className="absolute inset-0 z-0 opacity-85 pointer-events-auto">
        <GhostFibers
          glowColor={glowColor}
          lineColor={lineColor}
          secondaryColor={secondaryColor}
          layers={3}
          twist={1.4}
          threads={96}
          fiberStyle="dots"
          depthOfField={0.7}
          hoverEffect="focus"
          intro
          mouseInteraction
          gradient="depth"
          waves={1.2}
          volume={0.9}
          spread={1.5}
          scale={1.8}
          rotation={16}
          perspective={0.75}
          density={1.2}
          thickness={1.6}
          tips={0.2}
          foldGlow={1.4}
          speed={0.5}
          flow={0.4}
          rollSpeed={0.15}
          focusDepth={0}
          particles={0.6}
          sparkle={0.65}
          glow={1.1}
          brightness={1.25}
          vignette={0.25}
          grain={0.05}
          mouseStrength={1.2}
          pulseOnClick
          lightMode={false}
        />
      </div>

      {/* Ambient radial vignette for crystal-clear readability over dark purple */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_left_center,rgba(14,4,31,0.88)_0%,rgba(14,4,31,0.55)_55%,rgba(14,4,31,0.92)_100%)]"
        aria-hidden="true"
      />

      <div className="site-container relative z-10 w-full">
        <div className="max-w-3xl space-y-6">
          {badge && (
            <div>
              {typeof badge === 'string' ? (
                <span className="text-xs uppercase font-mono tracking-widest text-[#D4AF6A]">
                  {badge}
                </span>
              ) : (
                badge
              )}
            </div>
          )}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight leading-tight drop-shadow-md">
            {title}
          </h1>
          <p className="text-white/85 text-lg sm:text-xl font-light leading-relaxed drop-shadow-sm">
            {description}
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}

export default PageHero;
