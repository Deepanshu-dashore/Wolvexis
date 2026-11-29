"use client"

import React, { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Copy,
  Check,
  Send,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
} from "lucide-react"

const DEFAULT_ROLES = [
  { title: "UI/UX Designer Intern", type: "internship", comp: "Unpaid Mentorship Track" },
  { title: "Frontend Developer Intern", type: "internship", comp: "Unpaid Mentorship Track" },
  { title: "Next.js Developer Intern", type: "internship", comp: "Unpaid Mentorship Track" },
  { title: "MERN Stack Developer Intern", type: "internship", comp: "Unpaid Mentorship Track" },
  { title: "Full-Stack Developer Intern", type: "internship", comp: "Unpaid Mentorship Track" },
  { title: "Full-Stack Software Engineer", type: "job", comp: "Full-Time Position" },
  { title: "Backend & Systems Engineer", type: "job", comp: "Full-Time Position" },
]

function ApplyForm() {
  const searchParams = useSearchParams()
  const initialRole = searchParams.get("role") || ""

  const [roleTitle, setRoleTitle] = useState(initialRole || DEFAULT_ROLES[0].title)
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [resumeUrl, setResumeUrl] = useState("")
  const [githubUrl, setGithubUrl] = useState("")
  const [linkedinUrl, setLinkedinUrl] = useState("")
  const [portfolioUrl, setPortfolioUrl] = useState("")
  const [coverLetter, setCoverLetter] = useState("")
  const [agreedPolicy, setAgreedPolicy] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [successData, setSuccessData] = useState<{
    referenceId: string
    shareableLink: string
  } | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (initialRole) {
      setRoleTitle(initialRole)
    }
  }, [initialRole])

  const selectedRoleObj = DEFAULT_ROLES.find((r) => r.title === roleTitle) || {
    type: "internship",
    comp: "Unpaid Mentorship Track",
  }
  const isInternship = selectedRoleObj.type === "internship"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!fullName.trim()) {
      setError("Please enter your full name.")
      return
    }

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.")
      return
    }

    if (!resumeUrl.trim()) {
      setError("Please provide a resume or portfolio link (e.g. Google Drive link or personal portfolio).")
      return
    }

    if (!agreedPolicy) {
      setError("Please acknowledge our transparent evaluation & internship terms.")
      return
    }

    setLoading(true)

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roleTitle,
          type: selectedRoleObj.type,
          name: fullName,
          email,
          phone,
          resumeUrl,
          githubUrl,
          linkedinUrl,
          portfolioUrl,
          coverLetter,
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit application.")
      }

      const host = typeof window !== "undefined" ? window.location.origin : ""
      const link = `${host}/careers/status?id=${data.referenceId}`

      setSuccessData({
        referenceId: data.referenceId,
        shareableLink: link,
      })
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleCopyLink = () => {
    if (!successData?.shareableLink) return
    navigator.clipboard.writeText(successData.shareableLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  if (successData) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#E2E8F0] shadow-xl p-8 sm:p-12 text-center space-y-6">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-600">
            Application Submitted
          </span>
          <h2 className="text-3xl font-bold font-heading text-[#0F172A] tracking-tight">
            Thank you, {fullName}!
          </h2>
          <p className="text-sm text-[#475569] max-w-lg mx-auto">
            Your application for <strong className="text-[#0F172A]">{roleTitle}</strong> has been logged into our engineering candidate database. A confirmation email has been sent to <span className="font-mono text-[#0F172A]">{email}</span>.
          </p>
        </div>

        {/* Reference ID Card */}
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 text-left space-y-3">
          <div className="flex items-center justify-between text-xs text-[#64748B] font-mono">
            <span>REFERENCE IDENTIFIER</span>
            <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">STATUS: SUBMITTED</span>
          </div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-[#0F172A] tracking-wider select-all">
            {successData.referenceId}
          </div>
        </div>

        {/* Shareable Link Box */}
        <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-5 text-left space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E40AF]">
              Your Live Status Tracking Link
            </span>
            <span className="text-[11px] text-[#3B82F6] font-mono">Bookmark or share</span>
          </div>
          <p className="text-xs text-[#1E3A8A] leading-relaxed">
            Use this link anytime to check your real-time review progress and mentor assignments:
          </p>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={successData.shareableLink}
              className="flex-1 bg-white border border-[#CBD5E1] rounded-lg px-3 py-2 text-xs font-mono text-[#0F172A] truncate"
            />
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-[#E2E8F0]">
          <Link
            href={`/careers/status?id=${successData.referenceId}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm"
          >
            <span>View Status Stepper Now</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/careers"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] text-xs font-semibold rounded-xl transition-colors"
          >
            <span>Return to Careers</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#E2E8F0] shadow-xl overflow-hidden">
      {/* Top Banner */}
      <div className="bg-[#0B1F44] p-8 text-white relative">
        <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF6A] block mb-2">
          Wolvexis Engineering Candidate Desk
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold font-heading tracking-tight">
          Apply for Engineering Opportunities
        </h2>
        <p className="text-sm text-white/80 mt-2 max-w-xl leading-relaxed">
          Submit your GitHub, resume, and problem-solving history. All applications are reviewed on merit by senior engineering leads.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-6">
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Role Selector */}
        <div className="space-y-2">
          <label className="text-xs font-mono font-bold uppercase text-[#0F172A] tracking-wider block">
            Select Track / Role *
          </label>
          <select
            value={roleTitle}
            onChange={(e) => setRoleTitle(e.target.value)}
            className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-sm font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          >
            {DEFAULT_ROLES.map((r) => (
              <option key={r.title} value={r.title}>
                {r.title} — {r.comp}
              </option>
            ))}
          </select>
        </div>

        {/* Notice of Unpaid Mentorship for Internships */}
        {isInternship && (
          <div className="p-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-xl text-xs text-[#92400E] space-y-1">
            <span className="font-bold block uppercase tracking-wider">
              Transparent Internship Policy:
            </span>
            <p className="leading-relaxed">
              This track is an <strong>unpaid practical learning &amp; codebase mentorship program</strong>. You will receive direct senior code reviews, production repository access, and an official company-issued Internship Completion Certificate upon verified milestone delivery. We never charge any training or registration fees.
            </p>
          </div>
        )}

        {/* Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-mono font-semibold uppercase text-[#334155] tracking-wider block">
              Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Aman Sharma"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono font-semibold uppercase text-[#334155] tracking-wider block">
              Work / Personal Email *
            </label>
            <input
              type="email"
              required
              placeholder="e.g. aman@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
        </div>

        {/* Phone & Resume Link */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-mono font-semibold uppercase text-[#334155] tracking-wider block">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono font-semibold uppercase text-[#334155] tracking-wider block">
              Resume / CV Link *
            </label>
            <input
              type="url"
              required
              placeholder="Google Drive, Dropbox, or LinkedIn PDF link"
              value={resumeUrl}
              onChange={(e) => setResumeUrl(e.target.value)}
              className="w-full px-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
        </div>

        {/* Online Profiles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-mono font-semibold uppercase text-[#334155] tracking-wider block">
              GitHub Profile
            </label>
            <input
              type="url"
              placeholder="https://github.com/..."
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono font-semibold uppercase text-[#334155] tracking-wider block">
              LinkedIn Profile
            </label>
            <input
              type="url"
              placeholder="https://linkedin.com/in/..."
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono font-semibold uppercase text-[#334155] tracking-wider block">
              Portfolio / Projects
            </label>
            <input
              type="url"
              placeholder="https://yourportfolio.dev"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
        </div>

        {/* Cover Note */}
        <div className="space-y-2">
          <label className="text-xs font-mono font-semibold uppercase text-[#334155] tracking-wider block">
            Why Wolvexis &amp; What Have You Built?
          </label>
          <textarea
            rows={4}
            placeholder="Tell us about a technical problem you enjoyed solving, your favorite tech stack, and what you aim to achieve."
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            className="w-full p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB] leading-relaxed"
          />
        </div>

        {/* Policy Checkbox */}
        <label className="flex items-start gap-3 cursor-pointer pt-2">
          <input
            type="checkbox"
            checked={agreedPolicy}
            onChange={(e) => setAgreedPolicy(e.target.checked)}
            className="w-4 h-4 text-[#2563EB] rounded border-gray-300 mt-1 focus:ring-[#2563EB]"
          />
          <span className="text-xs text-[#475569] leading-relaxed">
            I confirm that my submitted details are accurate, and I acknowledge that Wolvexis Technologies evaluates applicants based on authentic technical merit and code reviews.
          </span>
        </label>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 px-8 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#93C5FD] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <span>Submitting Application...</span>
            ) : (
              <>
                <span>Submit Candidate Application</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default function ApplyPage() {
  return (
    <div className="py-20 lg:py-28 bg-[#F8FAFC] min-h-screen">
      <div className="site-container">
        {/* Back navigation */}
        <div className="mb-8">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#64748B] hover:text-[#2563EB] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Careers &amp; Internship Tracks</span>
          </Link>
        </div>

        <Suspense fallback={<div className="p-12 text-center text-sm font-mono text-slate-500">Loading Application Desk...</div>}>
          <ApplyForm />
        </Suspense>
      </div>
    </div>
  )
}
