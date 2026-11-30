"use client"

import React, { useState, useEffect } from "react"
import {
  Users,
  Search,
  ExternalLink,
  Mail,
  Send,
  CheckCircle2,
  Clock,
  Briefcase,
  GraduationCap,
  Sparkles,
  AlertCircle,
  RefreshCw,
  FileText,
  UserCheck,
  Award,
} from "lucide-react"

interface ApplicationItem {
  _id: string
  referenceId: string
  roleTitle: string
  type: "job" | "internship"
  name: string
  email: string
  phone?: string
  portfolioUrl?: string
  githubUrl?: string
  linkedinUrl?: string
  resumeUrl: string
  coverLetter?: string
  status: "submitted" | "under_review" | "interview" | "accepted" | "rejected"
  internalNotes?: string
  mentorAssigned?: string
  createdAt: string
}

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<ApplicationItem[]>([])
  const [loading, setLoading] = useState(true)
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [search, setSearch] = useState("")

  // Onboarding Modal state
  const [onboardingCandidate, setOnboardingCandidate] = useState<ApplicationItem | null>(null)
  const [mentorName, setMentorName] = useState("Siddharth Roy (Senior Systems Lead)")
  const [mentorEmail, setMentorEmail] = useState("mentors@wolvexis.com")
  const [startDate, setStartDate] = useState("Monday, Coordinated with Lead")
  const [sendingOnboarding, setSendingOnboarding] = useState(false)
  const [onboardingSuccessMessage, setOnboardingSuccessMessage] = useState("")

  // Certificate Modal state
  const [certificateCandidate, setCertificateCandidate] = useState<ApplicationItem | null>(null)
  const [certId, setCertId] = useState("")
  const [certMentor, setCertMentor] = useState("Siddharth Roy (Senior Systems Lead)")
  const [certSkills, setCertSkills] = useState("TypeScript, React, Architecture Review, Git Workflows")
  const [sendingCert, setSendingCert] = useState(false)
  const [certSuccessMessage, setCertSuccessMessage] = useState("")

  const fetchApplications = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/applications")
      const data = await res.json()
      if (data.success) {
        setApplications(data.applications)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchApplications()
  }, [])

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      })
      if (res.ok) {
        setApplications((prev) =>
          prev.map((item) =>
            item._id === id || item.referenceId === id
              ? { ...item, status: newStatus as any }
              : item
          )
        )
      }
    } catch (e) {
      console.error(e)
    }
  }

  const handleSendOnboarding = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!onboardingCandidate) return
    setSendingOnboarding(true)
    setOnboardingSuccessMessage("")

    try {
      const res = await fetch("/api/admin/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "onboarding",
          candidateName: onboardingCandidate.name,
          candidateEmail: onboardingCandidate.email,
          roleTitle: onboardingCandidate.roleTitle,
          type: onboardingCandidate.type,
          mentorName,
          mentorEmail,
          startDate,
        }),
      })

      const json = await res.json()
      if (res.ok && json.success) {
        // Also update candidate status to "accepted"
        await handleUpdateStatus(onboardingCandidate._id, "accepted")
        setOnboardingSuccessMessage(
          `Onboarding welcome email successfully dispatched to ${onboardingCandidate.email}!`
        )
        setTimeout(() => {
          setOnboardingCandidate(null)
          setOnboardingSuccessMessage("")
        }, 3000)
      } else {
        throw new Error(json.error || "Failed to dispatch onboarding email")
      }
    } catch (err: any) {
      alert("Error sending onboarding email: " + err.message)
    } finally {
      setSendingOnboarding(false)
    }
  }

  const openCertificateModal = (app: ApplicationItem) => {
    const generatedId = `WVX-2026-${app.referenceId.replace(/[^a-zA-Z0-9]/g, "").slice(-6).toUpperCase()}`
    setCertId(generatedId)
    setCertMentor(app.mentorAssigned || "Siddharth Roy (Senior Systems Lead)")
    setCertSkills(
      app.roleTitle.toLowerCase().includes("designer")
        ? "Figma, Design Tokens, User Journey Mapping, Design Systems"
        : "TypeScript, Full-Stack Architecture, Code Review, Git Sprints"
    )
    setCertificateCandidate(app)
    setCertSuccessMessage("")
  }

  const handleSendCertificate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!certificateCandidate) return
    setSendingCert(true)
    setCertSuccessMessage("")

    try {
      const res = await fetch("/api/admin/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "certificate",
          candidateName: certificateCandidate.name,
          candidateEmail: certificateCandidate.email,
          certificateId: certId,
          trackTitle: certificateCandidate.roleTitle,
          mentorName: certMentor,
          skillsVerified: certSkills,
          issueDate: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
        }),
      })

      const json = await res.json()
      if (res.ok && json.success) {
        setCertSuccessMessage(
          `Official Certificate of Completion [${certId}] successfully sent to ${certificateCandidate.email}!`
        )
        setTimeout(() => {
          setCertificateCandidate(null)
          setCertSuccessMessage("")
        }, 3500)
      } else {
        throw new Error(json.error || "Failed to dispatch certificate email")
      }
    } catch (err: any) {
      alert("Error sending certificate email: " + err.message)
    } finally {
      setSendingCert(false)
    }
  }

  const filtered = applications.filter((app) => {
    if (typeFilter !== "all" && app.type !== typeFilter) return false
    if (statusFilter !== "all" && app.status !== statusFilter) return false
    if (search.trim()) {
      const q = search.toLowerCase()
      const matchName = app.name.toLowerCase().includes(q)
      const matchEmail = app.email.toLowerCase().includes(q)
      const matchRole = app.roleTitle.toLowerCase().includes(q)
      const matchRef = app.referenceId.toLowerCase().includes(q)
      return matchName || matchEmail || matchRole || matchRef
    }
    return true
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-[#0F172A]">
            Candidate &amp; Intern Applications
          </h1>
          <p className="text-xs text-[#64748B]">
            Review code repositories, update application milestones, and send onboarding emails.
            Review code repositories, update milestones, and dispatch onboarding or completion certificates.
          </p>
        </div>

        <button
          onClick={fetchApplications}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#CBD5E1] rounded-xl text-xs font-semibold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Type filter */}
          <div className="flex items-center gap-1 bg-[#F1F5F9] p-1 rounded-xl">
            {["all", "internship", "job"].map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-colors ${typeFilter === t
                    ? "bg-white text-[#0F172A] shadow-xs"
                    : "text-[#64748B] hover:text-[#0F172A]"
                  }`}
              >
                {t === "all" ? "All Tracks" : t + "s"}
              </button>
            ))}
          </div>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs font-semibold text-[#334155]"
          >
            <option value="all">All Statuses</option>
            <option value="submitted">Submitted</option>
            <option value="under_review">Under Review</option>
            <option value="interview">Interview</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search candidate name, email, ref..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          />
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filtered.map((app) => (
          <div
            key={app._id}
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-[#2563EB]/40 transition-colors"
          >
            {/* Candidate Info */}
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-base text-[#0F172A]">{app.name}</span>
                <span className="text-[11px] font-mono text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded font-semibold">
                  {app.referenceId}
                </span>
                <span
                  className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${app.type === "internship"
                      ? "bg-amber-50 text-amber-800 border border-amber-200"
                      : "bg-purple-50 text-purple-800 border border-purple-200"
                    }`}
                >
                  {app.type.toUpperCase()}
                </span>
              </div>

              <div className="text-xs font-semibold text-[#0F172A] flex items-center gap-2">
                <span>{app.roleTitle}</span>
                <span className="text-[#CBD5E1]">&bull;</span>
                <a href={`mailto:${app.email}`} className="text-[#2563EB] hover:underline">
                  {app.email}
                </a>
                {app.phone && <span className="text-[#64748B]">&bull; {app.phone}</span>}
              </div>

              {/* Links strip */}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                <a
                  href={app.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume / CV</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                {app.githubUrl && (
                  <a
                    href={app.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#475569] hover:text-[#0F172A] inline-flex items-center gap-1"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {app.linkedinUrl && (
                  <a
                    href={app.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#475569] hover:text-[#0F172A] inline-flex items-center gap-1"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {app.portfolioUrl && (
                  <a
                    href={app.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#475569] hover:text-[#0F172A] inline-flex items-center gap-1"
                  >
                    <span>Portfolio</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              {app.coverLetter && (
                <div className="text-xs text-[#64748B] bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0] line-clamp-2 mt-2">
                  <strong className="text-[#334155]">Applicant Note:</strong> {app.coverLetter}
                </div>
              )}
            </div>

            {/* Actions & Status Dropdown */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
              {/* Status Select */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-[#64748B]">STATUS:</span>
                <select
                  value={app.status}
                  onChange={(e) => handleUpdateStatus(app._id, e.target.value)}
                  className={`text-xs font-mono font-bold uppercase px-3 py-1.5 rounded-xl border cursor-pointer focus:outline-none ${app.status === "accepted"
                      ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                      : app.status === "under_review"
                        ? "bg-blue-50 text-blue-800 border-blue-300"
                        : app.status === "interview"
                          ? "bg-purple-50 text-purple-800 border-purple-300"
                          : app.status === "rejected"
                            ? "bg-slate-100 text-slate-700 border-slate-300"
                            : "bg-amber-50 text-amber-800 border-amber-300"
                    }`}
                >
                  <option value="submitted">Submitted</option>
                  <option value="under_review">Under Review</option>
                  <option value="interview">Interview</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              {/* Onboarding Email Trigger Button */}
              <button
                type="button"
                onClick={() => setOnboardingCandidate(app)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B1F44] hover:bg-[#153268] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-xs whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>Send Onboarding Email</span>
              </button>
              {/* Action Buttons Row */}
              <div className="flex items-center gap-2">
                {/* Onboarding Email Trigger Button */}
                <button
                  type="button"
                  onClick={() => setOnboardingCandidate(app)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B1F44] hover:bg-[#153268] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-xs whitespace-nowrap"
                >
                  <Send className="w-3 h-3 text-[#D4AF6A]" />
                  <span>Onboarding Email</span>
                </button>

                {/* Certificate of Completion Trigger Button */}
                <button
                  type="button"
                  onClick={() => openCertificateModal(app)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-xs whitespace-nowrap"
                >
                  <Award className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>Send Certificate</span>
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-12 text-center text-[#94A3B8] font-mono text-xs">
            No candidate applications match the selected criteria.
          </div>
        )}
      </div>

      {/* Onboarding Welcome Email Modal */}
      {onboardingCandidate && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-[#E2E8F0]">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <span className="text-[11px] font-mono text-emerald-600 font-bold uppercase">
                  Candidate Acceptance
                </span>
                <h2 className="text-xl font-bold font-heading text-[#0F172A]">
                  Dispatch Onboarding Welcome Email
                </h2>
              </div>
              <button
                onClick={() => setOnboardingCandidate(null)}
                className="text-[#64748B] hover:text-[#0F172A] font-bold text-lg p-1"
              >
                &times;
              </button>
            </div>

            {onboardingSuccessMessage ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="text-sm font-bold text-emerald-900">{onboardingSuccessMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSendOnboarding} className="space-y-4 text-xs">
                <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">CANDIDATE:</span>
                    <strong className="text-[#0F172A]">{onboardingCandidate.name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">EMAIL:</span>
                    <span className="text-[#2563EB] font-mono">{onboardingCandidate.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">ROLE:</span>
                    <span className="text-[#0F172A] font-semibold">
                      {onboardingCandidate.roleTitle} ({onboardingCandidate.type})
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono font-semibold uppercase text-[#334155] block">
                    Assigned Mentor Name
                  </label>
                  <input
                    type="text"
                    required
                    value={mentorName}
                    onChange={(e) => setMentorName(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono font-semibold uppercase text-[#334155] block">
                    Mentor Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={mentorEmail}
                    onChange={(e) => setMentorEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono font-semibold uppercase text-[#334155] block">
                    Kick-off Date / Schedule
                  </label>
                  <input
                    type="text"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <p className="text-[11px] text-[#64748B] leading-relaxed pt-1">
                  Clicking below will dispatch the official Wolvexis Onboarding Welcome Email template to the candidate, automatically updating their application status to &quot;Accepted&quot;.
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => setOnboardingCandidate(null)}
                    className="px-4 py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={sendingOnboarding}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs inline-flex items-center gap-2 cursor-pointer"
                  >
                    {sendingOnboarding ? "Dispatching..." : "Send Onboarding Email"}
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Certificate of Completion Modal */}
      {certificateCandidate && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-[#E2E8F0]">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <span className="text-[11px] font-mono text-[#D4AF6A] font-bold uppercase">
                  Official Completion Credential
                </span>
                <h2 className="text-xl font-bold font-heading text-[#0F172A]">
                  Award &amp; Email Certificate
                </h2>
              </div>
              <button
                onClick={() => setCertificateCandidate(null)}
                className="text-[#64748B] hover:text-[#0F172A] font-bold text-lg p-1"
              >
                &times;
              </button>
            </div>

            {certSuccessMessage ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="text-sm font-bold text-emerald-900">{certSuccessMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSendCertificate} className="space-y-4 text-xs">
                <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">RECIPIENT:</span>
                    <strong className="text-[#0F172A]">{certificateCandidate.name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">EMAIL:</span>
                    <span className="text-[#2563EB] font-mono">{certificateCandidate.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">TRACK:</span>
                    <span className="text-[#0F172A] font-semibold">
                      {certificateCandidate.roleTitle}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono font-semibold uppercase text-[#334155] block">
                    Certificate Verification ID *
                  </label>
                  <input
                    type="text"
                    required
                    value={certId}
                    onChange={(e) => setCertId(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs font-mono font-bold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono font-semibold uppercase text-[#334155] block">
                    Supervising Mentor
                  </label>
                  <input
                    type="text"
                    required
                    value={certMentor}
                    onChange={(e) => setCertMentor(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono font-semibold uppercase text-[#334155] block">
                    Verified Competencies &amp; Skills
                  </label>
                  <input
                    type="text"
                    required
                    value={certSkills}
                    onChange={(e) => setCertSkills(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-relaxed">
                  Candidate will receive the formal Wolvexis Certificate of Completion with a direct verification link to: <br />
                  <span className="font-mono text-emerald-800 font-bold">/verify-certificate?id={certId}</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => setCertificateCandidate(null)}
                    className="px-4 py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={sendingCert}
                    className="px-6 py-2.5 bg-[#0B1F44] hover:bg-[#153268] disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs inline-flex items-center gap-2 cursor-pointer"
                  >
                    {sendingCert ? "Sending Certificate..." : "Dispatch Certificate"}
                    <Award className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
