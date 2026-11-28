"use client"

import { useState } from "react"
import {
  Compass,
  Code2,
  Rocket,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Layers,
  ShieldCheck,
} from "lucide-react"

const APPROACH_STAGES = [
  {
    step: "01",
    name: "Understand",
    tagline: "Commercial Discovery & Technical Feasibility",
    icon: Compass,
    summary: "Grounding technical choices in business objectives and operational realities.",
    details:
      "We begin by understanding business goals, user workflows, operational bottlenecks, and existing technical constraints. We evaluate feasibility and define measurable success criteria before writing a single line of code.",
    points: [
      "Discovery interviews with operational and executive stakeholders",
      "Analysis of technical debt, data models, and legacy dependencies",
      "Domain boundary mapping and business KPI alignment",
      "Clear scope boundary definition and risk mitigation strategy",
    ],
  },
  {
    step: "02",
    name: "Engineer",
    tagline: "Resilient Architecture & Disciplined Development",
    icon: Code2,
    summary: "Designing robust architectures, developing modular software, and validating quality.",
    details:
      "We design resilient systems and develop software through disciplined engineering practices. Our iterative development combines strict typing, peer code reviews, continuous testing, and transparent progress demonstrations.",
    points: [
      "Domain-driven schema modeling and clean OpenAPI/GraphQL contracts",
      "Modular, testable TypeScript and high-throughput backend services",
      "Automated CI/CD pipelines, unit testing, and security scanning",
      "Weekly sprint cadence with transparent working software demonstrations",
    ],
  },
  {
    step: "03",
    name: "Evolve",
    tagline: "Zero-Downtime Deployment & Evolutionary Scaling",
    icon: Rocket,
    summary: "Deploying with confidence, monitoring health, and continuously scaling systems.",
    details:
      "Delivery is the beginning of a system's operational lifecycle. We manage zero-downtime production releases, configure automated telemetry, and partner for continuous architectural improvements as your organization expands.",
    points: [
      "Automated infrastructure provisioning (IaC) and cloud deployments",
      "Real-time error tracking, latency monitoring, and health metrics",
      "Database index tuning, query profiling, and capacity scaling",
      "Continuous architectural evolution aligned with business growth",
    ],
  },
]

export function OurApproach() {
  const [activeStep, setActiveStep] = useState(0)

  const current = APPROACH_STAGES[activeStep]
  const StageIcon = current.icon

  return (
    <section className="bg-[#0B1F44] text-white py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle architectural background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:28px_28px]"
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/15 text-[11px] font-mono uppercase tracking-[0.18em] text-[#D4AF6A]">
            <Layers className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>Delivery Methodology</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight text-white leading-tight">
            Build better systems. Create better outcomes.
          </h2>

          <p className="text-white/80 text-base sm:text-lg font-light leading-relaxed">
            A disciplined, three-stage engineering cycle engineered to turn complex enterprise requirements
            into dependable digital software.
          </p>
        </div>

        {/* 3-Stage Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {APPROACH_STAGES.map((stage, idx) => {
            const isActive = activeStep === idx
            const Icon = stage.icon

            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`text-left p-6 sm:p-7 transition-all duration-200 relative border cursor-pointer group ${
                  isActive
                    ? "bg-[#132D5E] border-[#D4AF6A] shadow-md"
                    : "bg-[#0B1F44]/90 border-[#132D5E]/80 hover:border-[#132D5E] hover:bg-[#0E2652]"
                }`}
              >
                {/* Active Top Gold Highlight Bar */}
                {isActive && (
                  <span
                    className="absolute top-0 left-0 right-0 h-[3px] bg-[#D4AF6A]"
                    aria-hidden="true"
                  />
                )}

                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-xs font-mono tracking-widest font-bold ${
                      isActive ? "text-[#D4AF6A]" : "text-white/60"
                    }`}
                  >
                    PHASE {stage.step}
                  </span>
                  <div
                    className={`w-9 h-9 flex items-center justify-center rounded-xs transition-colors ${
                      isActive
                        ? "bg-[#D4AF6A] text-[#0B1F44]"
                        : "bg-[#132D5E]/60 text-white/70 group-hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-xl font-heading font-bold text-white mb-1.5">
                  {stage.name}
                </h3>

                <p className="text-xs text-white/70 leading-relaxed line-clamp-2">
                  {stage.summary}
                </p>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-medium">
                  <span className={isActive ? "text-[#D4AF6A]" : "text-white/50"}>
                    {isActive ? "Currently viewing" : "Click to view phase"}
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 transition-transform ${
                      isActive ? "text-[#D4AF6A] translate-x-1" : "text-white/40 group-hover:translate-x-0.5"
                    }`}
                  />
                </div>
              </button>
            )
          })}
        </div>

        {/* Detailed Canvas Panel */}
        <div className="bg-[#06122B] border border-[#132D5E] p-8 sm:p-10 lg:p-12 shadow-lg relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Strategic Overview */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="inline-block text-xs font-mono font-bold text-[#D4AF6A] tracking-widest uppercase bg-[#D4AF6A]/15 px-3 py-1">
                  Phase {current.step} / 03
                </span>
                <h4 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                  {current.name}: {current.tagline}
                </h4>
              </div>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed font-light">
                {current.details}
              </p>

              <div className="p-4 bg-[#0B1F44]/80 border border-[#132D5E] text-xs text-white/75 space-y-1">
                <span className="font-semibold text-white block uppercase tracking-wider text-[10px]">
                  Quality Assurance Baseline
                </span>
                <p>
                  Every milestone in this phase requires verified architectural documentation and stakeholder sign-off.
                </p>
              </div>
            </div>

            {/* Right Column: Engineering Activities Grid */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between border-b border-[#132D5E] pb-3">
                <p className="text-xs font-bold tracking-wider uppercase text-white/90">
                  Key Deliverables &amp; Verifications
                </p>
                <div className="flex items-center gap-1.5 text-xs text-[#D4AF6A] font-mono">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verified Standards</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {current.points.map((point) => (
                  <div
                    key={point}
                    className="p-4 bg-[#0B1F44] border border-[#132D5E] hover:border-[#D4AF6A]/60 transition-colors flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                    <span className="text-xs text-white/85 leading-relaxed font-normal">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              {/* Step Navigation Controls */}
              <div className="pt-6 border-t border-[#132D5E] flex items-center justify-between text-xs">
                <button
                  type="button"
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-2 px-3 py-2 text-white/70 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#D4AF6A]" />
                  <span>Previous Phase</span>
                </button>

                <div className="flex items-center gap-2">
                  {APPROACH_STAGES.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full transition-all ${
                        activeStep === i ? "w-6 bg-[#D4AF6A]" : "w-2 bg-white/30"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  disabled={activeStep === APPROACH_STAGES.length - 1}
                  onClick={() =>
                    setActiveStep((prev) => Math.min(APPROACH_STAGES.length - 1, prev + 1))
                  }
                  className="inline-flex items-center gap-2 px-3 py-2 text-white/70 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span>Next Phase</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF6A]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
