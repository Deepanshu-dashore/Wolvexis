"use client"

import React, { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { ShieldCheck, Search, CheckCircle2, XCircle, AlertTriangle, ArrowLeft, Building2, Calendar, FileCheck, ExternalLink } from "lucide-react"

// Sample verified registry for demonstration and testing
const SAMPLE_REGISTRY: Record<string, {
  name: string
  type: string
  track: string
  issuedOn: string
  status: "Verified Authentic"
  lead: string
}> = {
  "WVX-2026-INT-10492": {
    name: "Arjun Verma",
    type: "Internship Completion Certificate",
    track: "Full-Stack Enterprise Systems & Microservices",
    issuedOn: "January 15, 2026",
    status: "Verified Authentic",
    lead: "Engineering Practice Lead",
  },
  "WVX-2026-PRJ-08241": {
    name: "Pooja Sharma",
    type: "Project Completion Certificate",
    track: "Distributed Database & Queue Architecture",
    issuedOn: "February 20, 2026",
    status: "Verified Authentic",
    lead: "Backend Systems Lead",
  },
  "WVX-DEMO-2026": {
    name: "Demonstration Candidate",
    type: "Internship Completion Certificate",
    track: "Web Application Engineering (Next.js & PostgreSQL)",
    issuedOn: "November 2025",
    status: "Verified Authentic",
    lead: "Senior Technical Mentor",
  },
}

function VerifyCertificateContent() {
  const searchParams = useSearchParams()
  const initialId = searchParams.get("id") || ""

  const [certId, setCertId] = useState(initialId)
  const [queryStatus, setQueryStatus] = useState<"idle" | "loading" | "found" | "not_found">("idle")
  const [result, setResult] = useState<any>(null)

  const runVerify = async (rawId: string) => {
    const cleanId = rawId.trim().toUpperCase()
    if (!cleanId) return

    setQueryStatus("loading")
    try {
      const res = await fetch(`/api/certificates/verify?id=${encodeURIComponent(cleanId)}`, {
        cache: "no-store",
      })
      if (res.ok) {
        const data = await res.json()
        if (data.found && data.certificate) {
          setResult(data.certificate)
          setQueryStatus("found")
          return
        }
      }
    } catch {
      // Fall back to built-in demonstration registry below
    }

    if (SAMPLE_REGISTRY[cleanId]) {
      setResult({ id: cleanId, ...SAMPLE_REGISTRY[cleanId] })
      setQueryStatus("found")
    } else {
      setResult(null)
      setQueryStatus("not_found")
    }
  }

  useEffect(() => {
    if (initialId) {
      setCertId(initialId)
      runVerify(initialId)
    }
  }, [initialId])

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = certId.trim()
    if (!clean) return
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `/verify-certificate?id=${encodeURIComponent(clean)}`)
    }
    runVerify(clean)
  }

  return (
    <div className="bg-[#FAF9F6] text-[#17191B] min-h-screen">
      {/* Header */}
      <section className="bg-[#06122B] text-white pt-16 pb-20 border-b border-[#132D5E] relative overflow-hidden">
        <div className="site-container relative z-10 space-y-6 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/15 rounded-full text-xs font-mono uppercase tracking-widest text-[#D4AF6A]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Digital Credential Registry</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight">
            Certificate Verification Portal
          </h1>

          <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed max-w-2xl mx-auto">
            Verify the authenticity of company-issued internship, project, and training completion certificates awarded by Wolvexis Technologies.
          </p>
        </div>
      </section>

      {/* Verification Container */}
      <section className="py-12 lg:py-16">
        <div className="site-container max-w-3xl mx-auto space-y-8">
          {/* Lookup Card */}
          <div className="bg-white border border-[#E2E6EB] p-8 sm:p-10 rounded-xs shadow-xs space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-heading font-semibold text-[#0B1F44]">
                Enter Certificate Identification Code
              </h2>
              <p className="text-xs text-[#5A626A]">
                Input the unique certificate code found at the bottom-left or beneath the QR code on the certificate (e.g. <span className="font-mono font-semibold text-[#0B1F44]">WVX-2026-INT-10492</span> or demo code <span className="font-mono font-semibold text-[#2563EB]">WVX-DEMO-2026</span>).
              </p>
            </div>

            <form onSubmit={handleVerify} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    required
                    value={certId}
                    onChange={(e) => setCertId(e.target.value)}
                    placeholder="e.g. WVX-2026-INT-10492"
                    className="w-full bg-[#FAF9F6] border border-[#E2E6EB] px-4 py-3.5 text-sm font-mono text-[#0B1F44] uppercase tracking-wider focus:outline-none focus:border-[#2563EB] transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#0B1F44] hover:bg-[#132D5E] text-white text-xs font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <Search className="w-4 h-4 text-[#D4AF6A]" />
                  <span>Verify Credential</span>
                </button>
              </div>
            </form>

            {/* Results Section */}
            {queryStatus === "loading" && (
              <div className="mt-6 p-6 bg-[#FAF9F6] border border-[#E2E6EB] rounded-xs text-center text-xs font-mono text-[#5A626A]">
                Verifying credential against Wolvexis Registry...
              </div>
            )}

            {queryStatus === "found" && result && (
              <div className="mt-6 p-6 sm:p-8 bg-emerald-50/50 border-2 border-emerald-500/40 rounded-xs space-y-5 animate-in fade-in duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-emerald-200">
                  <div className="flex items-center gap-2.5 text-emerald-800">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    <div>
                      <h3 className="text-base font-bold text-[#0B1F44]">Official Credential Confirmed</h3>
                      <span className="text-xs font-mono text-emerald-700">Status: {result.status}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 bg-white border border-emerald-300 text-[#0B1F44] font-bold rounded-xs self-start sm:self-auto">
                    {result.id}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[#5A626A] block">Recipient Name:</span>
                    <strong className="text-sm text-[#0B1F44] font-heading">{result.name}</strong>
                  </div>
                  <div>
                    <span className="text-[#5A626A] block">Certificate Type:</span>
                    <strong className="text-sm text-[#0B1F44]">{result.type}</strong>
                  </div>
                  <div>
                    <span className="text-[#5A626A] block">Project / Specialization:</span>
                    <span className="text-xs font-medium text-[#17191B]">{result.track}</span>
                  </div>
                  <div>
                    <span className="text-[#5A626A] block">Issued On:</span>
                    <span className="text-xs font-mono text-[#17191B]">{result.issuedOn}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-emerald-200/80 text-[11px] text-[#5A626A] leading-relaxed">
                  <p>
                    <strong>Issuer:</strong> Wolvexis Technologies • Supervised by: {result.lead}
                  </p>
                </div>
              </div>
            )}

            {queryStatus === "not_found" && (
              <div className="mt-6 p-6 bg-red-50 border border-red-200 rounded-xs space-y-3 animate-in fade-in duration-300">
                <div className="flex items-start gap-3 text-red-900">
                  <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold">Credential Not Found</h3>
                    <p className="text-xs text-red-800 leading-relaxed">
                      No active record matching ID <span className="font-mono font-bold">{certId.toUpperCase()}</span> was located in our verified issuance database.
                    </p>
                  </div>
                </div>
                <div className="pt-2 text-xs text-[#5A626A] border-t border-red-200 space-y-1">
                  <p><strong>Possible reasons:</strong></p>
                  <ul className="list-disc pl-4 space-y-0.5">
                    <li>Typographical error in the identification code.</li>
                    <li>Certificate is recently approved and pending periodic registry synchronization (7–10 days).</li>
                    <li>The certificate was issued prior to digital tracking or has been revoked for non-compliance.</li>
                  </ul>
                  <p className="pt-2">
                    For manual verification requests by HR or institutional auditors, email <a href="mailto:certificates@wolvexistechnologies.cloud" className="text-[#0B1F44] font-semibold underline">certificates@wolvexistechnologies.cloud</a>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Mandatory Educational & Institutional Disclaimer */}
          <div className="p-6 bg-[#F0F4FA] border border-[#E2E6EB] rounded-xs space-y-3 text-xs text-[#0B1F44]">
            <div className="flex items-center gap-2 font-bold text-sm text-[#0B1F44]">
              <AlertTriangle className="w-4 h-4 text-[#D4AF6A]" />
              <span>Mandatory Legal &amp; Academic Disclaimer:</span>
            </div>
            <p className="leading-relaxed">
              Wolvexis Technologies is an independent technology company focused on building software solutions, developing digital products, creating practical project opportunities, and supporting professional growth. It is not an educational institution, college, or university, and holds no affiliation with UGC, AICTE, or government ministries. Company-issued certificates represent practical industry project or internship participation only and do not constitute an academic degree, diploma, or government-recognized qualification.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-mono">
              <Link href="/certificate-policy" className="text-[#2563EB] underline hover:text-[#0B1F44]">
                Read Certificate Policy &rarr;
              </Link>
              <Link href="/disclaimer" className="text-[#2563EB] underline hover:text-[#0B1F44]">
                Read Educational Disclaimer &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function VerifyCertificatePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-xs font-mono text-[#5A626A]">
          Loading Verification Portal...
        </div>
      }
    >
      <VerifyCertificateContent />
    </Suspense>
  )
}
