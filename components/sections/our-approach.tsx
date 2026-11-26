"use client"

import { useState } from "react"
import { CheckCircle2, ArrowRight } from "lucide-react"

const APPROACH_STAGES = [
  {
    step: "01",
    name: "Understand",
    summary: "Grounding technical choices in business objectives and operational realities.",
    details:
      "We begin by understanding business goals, user workflows, operational bottlenecks, and existing technical constraints. We evaluate feasibility and define measurable success criteria before writing code.",
    points: [
      "Discovery interviews with operational stakeholders",
      "Analysis of technical debt and architectural dependencies",
      "Definition of domain boundaries and business metrics",
      "Clear scope alignment and risk mitigation planning",
    ],
  },
  {
    step: "02",
    name: "Engineer",
    summary: "Designing robust architectures, developing modular software, and validating quality.",
    details:
      "We design resilient systems and develop software through disciplined engineering practices. Our iterative development combines strict typing, peer code reviews, continuous testing, and transparent progress demonstrations.",
    points: [
      "Domain-driven schema modeling and clean API contracts",
      "Modular, testable TypeScript and backend architectures",
      "Continuous integration, automated testing, and security checks",
      "Weekly sprint cadence with transparent working software demos",
    ],
  },
  {
    step: "03",
    name: "Evolve",
    summary: "Deploying with confidence, monitoring health, and continuously scaling systems.",
    details:
      "Delivery is the beginning of a system's lifecycle. We manage zero-downtime production releases, configure automated telemetry, and partner for iterative improvements as your business expands.",
    points: [
      "Automated CI/CD pipelines and infrastructure provisioning",
      "Real-time error tracking, latency monitoring, and health metrics",
      "Database tuning, indexing, and performance optimization",
      "Continuous architectural evolution aligned with growth",
    ],
  },
]

export function OurApproach() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="bg-[#0B1F44] text-white py-20 lg:py-32 relative overflow-hidden">
      <div className="site-container">
        {/* Header */}
        <div className="max-w-2xl mb-16 space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF6A]">
            Our Engineering Methodology
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight text-white leading-tight">
            Build better systems. Create better outcomes.
          </h2>
          <p className="text-white/80 text-base sm:text-lg font-light leading-relaxed">
            A disciplined, three-stage engineering cycle engineered to turn complex business requirements
            into dependable digital software.
          </p>
        </div>

        {/* Step Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 border-b border-[#132D5E] pb-6">
          {APPROACH_STAGES.map((stage, idx) => {
            const isActive = activeStep === idx
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`text-left p-6 transition-all duration-300 relative border ${
                  isActive
                    ? "bg-[#132D5E]/80 border-[#D4AF6A]"
                    : "bg-[#0B1F44] border-[#132D5E]/60 hover:border-[#132D5E] opacity-75 hover:opacity-100"
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 left-0 right-0 h-1 bg-[#D4AF6A]" aria-hidden="true" />
                )}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono tracking-widest text-[#D4AF6A] font-semibold">
                    STAGE {stage.step}
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform ${
                      isActive ? "text-[#D4AF6A] translate-x-1" : "text-white/40"
                    }`}
                  />
                </div>
                <h3 className="text-xl font-heading font-semibold text-white">{stage.name}</h3>
                <p className="text-xs text-white/70 mt-2 line-clamp-2">{stage.summary}</p>
              </button>
            )
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div className="bg-[#06122B] border border-[#132D5E] p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block text-xs font-mono font-semibold text-[#D4AF6A] tracking-widest uppercase bg-[#D4AF6A]/15 px-3 py-1">
                Phase {APPROACH_STAGES[activeStep].step}
              </span>
              <h4 className="text-2xl sm:text-3xl font-heading font-semibold text-white">
                {APPROACH_STAGES[activeStep].name}: The Foundation of Quality
              </h4>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed font-light">
                {APPROACH_STAGES[activeStep].details}
              </p>
            </div>

            <div className="lg:col-span-7 bg-[#0B1F44]/90 border border-[#132D5E] p-6 sm:p-8 space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-white/90">
                Core Activities &amp; Verifications
              </p>
              <ul className="space-y-3.5">
                {APPROACH_STAGES[activeStep].points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
