"use client"

import React, { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  Search,
  CheckCircle2,
  Clock,
  Sparkles,
  AlertCircle,
  ShieldCheck,
  UserCheck,
  Code2,
} from "lucide-react"

interface ApplicationStatusData {
  referenceId: string
  roleTitle: string
  type: string
  name: string
  email: string
  status:
    | "submitted"
    | "under_review"
    | "interview"
    | "accepted"
    | "onboarded"
    | "in_progress"
    | "certificate_issued"
    | "rejected"
  appliedAt: string
  updatedAt: string
  mentorAssigned?: string
}

function StatusTracker() {
  const searchParams = useSearchParams()
  const initialId = searchParams.get("id") || ""

  const [query, setQuery] = useState(initialId)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [data, setData] = useState<ApplicationStatusData | null>(null)

  const fetchStatus = async (refId: string) => {
    const clean = refId.trim()
    if (!clean) return
    setLoading(true)
    setError("")

    try {
      const paramKey = clean.includes("@") ? "email" : "id"
      const res = await fetch(`/api/applications/status?${paramKey}=${encodeURIComponent(clean)}`, {
        cache: "no-store",
      })
      const json = await res.json()

      if (!res.ok || !json.success) {
        throw new Error(json.error || "No application found matching this reference ID.")
      }

      setData(json.application)
    } catch (err: any) {
      setError(err.message || "Failed to load application status.")
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (initialId) {
      setQuery(initialId)
      fetchStatus(initialId)
    }
  }, [initialId])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = query.trim()
    if (!clean) return
    if (typeof window !== "undefined") {
      const nextUrl = `/careers/status?id=${encodeURIComponent(clean)}`
      window.history.replaceState(null, "", nextUrl)
    }
    fetchStatus(clean)
  }

  // Stepper calculations
  const steps = [
    { key: "submitted", label: "Application Logged", desc: "Logged in Wolvexis system" },
    { key: "under_review", label: "Codebase Review", desc: "Evaluation of code & portfolio" },
    { key: "interview", label: "Technical Sync", desc: "Discussion with engineering lead" },
    { key: "accepted", label: "Onboarding & Active Track", desc: "Accepted, onboarded & active work" },
    { key: "certificate_issued", label: "Completion & Credential", desc: "Final decision & certificate issued" },
  ]

  const getStepIndex = (status: string) => {
    switch (status) {
      case "submitted":
        return 0
      case "under_review":
        return 1
      case "interview":
        return 2
      case "accepted":
      case "onboarded":
      case "in_progress":
        return 3
      case "certificate_issued":
      case "rejected":
        return 4
      default:
        return 0
    }
  }

  const currentStep = data ? getStepIndex(data.status) : 0

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Search Header */}
      <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl sm:text-3xl font-bold font-heading text-[#0F172A] tracking-tight">
          Track Your Application Status
        </h1>
        <p className="text-sm text-[#475569]">
          Enter your Application Reference ID (e.g. <span className="font-mono text-[#0F172A]">WVX-APP-...</span>) or registered email to check the current review stage.
        </p>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              placeholder="e.g. WVX-APP-M3K9X"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-sm font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm"
          >
            {loading ? "Searching..." : "Track Status"}
          </button>
        </form>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Results View */}
      {data && (
        <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xl overflow-hidden space-y-8 p-8 sm:p-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
                {data.type.toUpperCase()} TRACK
              </span>
              <h2 className="text-2xl font-bold font-heading text-[#0F172A] mt-1">
                {data.roleTitle}
              </h2>
              <p className="text-xs text-[#64748B] mt-1">
                Applicant: <strong className="text-[#0F172A]">{data.name}</strong> ({data.email})
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs font-mono text-[#64748B] block">REFERENCE ID</span>
              <span className="font-mono font-bold text-base text-[#0F172A] bg-[#F1F5F9] px-3 py-1 rounded-md inline-block mt-1">
                {data.referenceId}
              </span>
            </div>
          </div>

          {/* Stepper Timeline */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#64748B]">
              Application Milestones
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {steps.map((step, idx) => {
                const isPassed = idx < currentStep
                const isCurrent = idx === currentStep
                return (
                  <div
                    key={step.key}
                    className={`p-4 rounded-2xl border transition-all ${
                      isCurrent
                        ? "bg-[#EFF6FF] border-[#2563EB] shadow-sm"
                        : isPassed
                        ? "bg-[#F8FAFC] border-emerald-300"
                        : "bg-[#FAFAFC] border-[#E2E8F0] opacity-50"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          isPassed
                            ? "bg-emerald-500 text-white"
                            : isCurrent
                            ? "bg-[#2563EB] text-white"
                            : "bg-[#CBD5E1] text-[#64748B]"
                        }`}
                      >
                        {isPassed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>
                      <span className="text-xs font-bold text-[#0F172A]">
                        {step.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B] leading-snug">
                      {step.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Detailed Decision Card */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#64748B]">
                Current Candidate Status
              </span>
              <span
                className={`text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                  data.status === "accepted" || data.status === "onboarded" || data.status === "certificate_issued"
                    ? "bg-emerald-100 text-emerald-800"
                    : data.status === "in_progress"
                    ? "bg-indigo-100 text-indigo-800"
                    : data.status === "rejected"
                    ? "bg-slate-200 text-slate-700"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {data.status.replace(/_/g, " ").toUpperCase()}
              </span>
            </div>

            {data.status === "submitted" && (
              <p className="text-sm text-[#475569] leading-relaxed">
                Your application has been received and queued for initial technical assessment. Our engineering leads review codebases on a rolling basis within 3 to 5 business days.
              </p>
            )}

            {data.status === "under_review" && (
              <p className="text-sm text-[#475569] leading-relaxed">
                A senior engineer is currently examining your GitHub repositories, code architecture, and problem-solving history.
              </p>
            )}

            {data.status === "interview" && (
              <p className="text-sm text-[#475569] leading-relaxed">
                You have been shortlisted for a technical discussion! Please check your email for the mentor meeting invite.
              </p>
            )}

            {data.status === "accepted" && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-emerald-800">
                  Congratulations! You have been accepted to join the Wolvexis Engineering Track.
                </p>
                {data.mentorAssigned && (
                  <p className="text-xs text-[#334155] font-mono">
                    Assigned Mentor: <strong className="text-[#0F172A]">{data.mentorAssigned}</strong>
                  </p>
                )}
                <p className="text-xs text-[#64748B]">
                  Please check your inbox for your formal Onboarding Welcome Email with GitHub repository access instructions.
                </p>
              </div>
            )}

            {data.status === "onboarded" && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-emerald-800">
                  You have been officially Onboarded onto the Wolvexis Engineering Track.
                </p>
                {data.mentorAssigned && (
                  <p className="text-xs text-[#334155] font-mono">
                    Assigned Mentor: <strong className="text-[#0F172A]">{data.mentorAssigned}</strong>
                  </p>
                )}
                <p className="text-xs text-[#64748B]">
                  Your onboarding letter and track workspace instructions have been issued. Check your inbox for sprint guidelines.
                </p>
              </div>
            )}

            {data.status === "in_progress" && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-indigo-800">
                  Your internship / engineering track is currently In Progress.
                </p>
                {data.mentorAssigned && (
                  <p className="text-xs text-[#334155] font-mono">
                    Assigned Mentor: <strong className="text-[#0F172A]">{data.mentorAssigned}</strong>
                  </p>
                )}
                <p className="text-xs text-[#64748B]">
                  Continue collaborating with your assigned lead on repository milestones and pull request reviews.
                </p>
              </div>
            )}

            {data.status === "certificate_issued" && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-emerald-800">
                  Track Completed! Your official Wolvexis Certificate of Completion has been issued.
                </p>
                {data.mentorAssigned && (
                  <p className="text-xs text-[#334155] font-mono">
                    Supervising Mentor: <strong className="text-[#0F172A]">{data.mentorAssigned}</strong>
                  </p>
                )}
                <p className="text-xs text-[#64748B]">
                  Check your inbox for your PDF credential and verify it anytime using the Certificate Verification Portal.
                </p>
              </div>
            )}

            {data.status === "rejected" && (
              <p className="text-sm text-[#475569] leading-relaxed">
                While we were impressed with your application, we are unable to offer a position in this review cycle. We encourage you to keep building and re-apply in 6 months!
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function StatusPage() {
  return (
    <div className="py-20 lg:py-28 bg-[#F8FAFC] min-h-screen">
      <div className="site-container">
        <div className="mb-8">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#64748B] hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Careers Desk</span>
          </Link>
        </div>

        <Suspense fallback={<div className="p-12 text-center text-sm font-mono text-slate-500">Loading Application Tracker...</div>}>
          <StatusTracker />
        </Suspense>
      </div>
    </div>
  )
}
