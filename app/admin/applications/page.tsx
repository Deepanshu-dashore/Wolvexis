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
  Download,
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
  const [internshipId, setInternshipId] = useState("")
  const [department, setDepartment] = useState("Software Engineering & Product Development")
  const [workMode, setWorkMode] = useState("Remote [India]")
  const [workLocation, setWorkLocation] = useState("Remote / Indore Engineering Hub")
  const [workSchedule, setWorkSchedule] = useState("Monday – Friday, 10:00 AM – 6:00 PM IST (Flexible)")
  const [compensation, setCompensation] = useState("Unpaid Practical Mentorship Track")
  const [reportingManager, setReportingManager] = useState("Siddharth Roy (Senior Engineering Lead)")
  const [mentorEmail, setMentorEmail] = useState("internships@wolvexistechnologies.cloud")
  const [startDate, setStartDate] = useState("Monday, Coordinated with Lead")
  const [endDate, setEndDate] = useState("3 Months from Joining")
  const [duration, setDuration] = useState("12 Weeks (3 Months)")
  const [submissionDeadline, setSubmissionDeadline] = useState("Within 3 business days")
  const [joiningLetterUrl, setJoiningLetterUrl] = useState("")
  const [joiningLetterFileName, setJoiningLetterFileName] = useState("")
  const [attachAutoOfferLetter, setAttachAutoOfferLetter] = useState(true)
  const [generatingLetter, setGeneratingLetter] = useState(false)
  const [generatedPreviewUrl, setGeneratedPreviewUrl] = useState("")
  const [uploadingLetter, setUploadingLetter] = useState(false)
  const [sendingOnboarding, setSendingOnboarding] = useState(false)
  const [onboardingSuccessMessage, setOnboardingSuccessMessage] = useState("")

  const closeOnboardingModal = () => {
    if (generatedPreviewUrl) {
      URL.revokeObjectURL(generatedPreviewUrl)
    }
    setGeneratedPreviewUrl("")
    setOnboardingCandidate(null)
  }

  const openOnboardingModal = (app: ApplicationItem) => {
    if (generatedPreviewUrl) {
      URL.revokeObjectURL(generatedPreviewUrl)
    }
    setOnboardingCandidate(app)
    const suffix = app.referenceId ? app.referenceId.replace(/[^0-9]/g, "").slice(-4) : Math.random().toString(36).substring(2, 6).toUpperCase()
    setInternshipId(`WOL-INT-2026-${suffix || "0101"}`)
    setDepartment(app.type === "internship" ? "Software Engineering & Product Development" : "Core Systems Engineering")
    setWorkMode("Remote [India]")
    setWorkLocation("Remote / Indore Engineering Hub")
    setWorkSchedule("Monday – Friday, 10:00 AM – 6:00 PM IST (Flexible)")
    setCompensation(app.type === "internship" ? "Unpaid Practical Mentorship Track" : "Full-Time Compensation Package")
    setReportingManager("Siddharth Roy (Senior Engineering Lead)")
    setMentorEmail(app.type === "internship" ? "internships@wolvexistechnologies.cloud" : "careers@wolvexistechnologies.cloud")
    setStartDate("Monday, Coordinated with Lead")
    setEndDate("3 Months from Joining")
    setDuration(app.type === "internship" ? "12 Weeks (3 Months)" : "Full-Time Permanent")
    setSubmissionDeadline("Within 3 business days")
    setJoiningLetterUrl("")
    setJoiningLetterFileName("")
    setAttachAutoOfferLetter(true)
    setGeneratedPreviewUrl("")
    setOnboardingSuccessMessage("")
  }

  const handleGenerateOfferLetter = async () => {
    if (!onboardingCandidate) return
    setGeneratingLetter(true)
    try {
      const res = await fetch("/api/admin/offer-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId: internshipId,
          candidateName: onboardingCandidate.name,
          candidateEmail: onboardingCandidate.email,
          candidatePhone: onboardingCandidate.phone || "+91 98765 43210",
          roleTitle: onboardingCandidate.roleTitle,
          startDate,
          endDate,
          duration,
          workMode,
          workLocation,
          compensation,
          submissionDeadline,
        }),
      })

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || "Failed to generate dynamic offer letter PDF.")
      }

      const blob = await res.blob()
      if (generatedPreviewUrl) {
        URL.revokeObjectURL(generatedPreviewUrl)
      }
      const blobUrl = URL.createObjectURL(blob)
      setGeneratedPreviewUrl(blobUrl)
      setAttachAutoOfferLetter(true)
      setJoiningLetterUrl("")
      setJoiningLetterFileName("")
    } catch (e: any) {
      alert(e.message || "Error generating offer letter PDF")
    } finally {
      setGeneratingLetter(false)
    }
  }

  const handleJoiningLetterUpload = async (file: File) => {
    setUploadingLetter(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      const res = await fetch("/api/upload/resume", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setJoiningLetterUrl(data.url)
        setJoiningLetterFileName(data.fileName || file.name)
        setAttachAutoOfferLetter(false)
        if (generatedPreviewUrl) {
          URL.revokeObjectURL(generatedPreviewUrl)
          setGeneratedPreviewUrl("")
        }
      } else {
        alert(data.error || "Failed to upload joining letter.")
      }
    } catch (e: any) {
      alert(e.message || "Upload error")
    } finally {
      setUploadingLetter(false)
    }
  }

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
          candidatePhone: onboardingCandidate.phone,
          roleTitle: onboardingCandidate.roleTitle,
          type: onboardingCandidate.type,
          internshipId,
          department,
          startDate,
          endDate,
          duration: duration || `${startDate} to ${endDate}`,
          workMode,
          workLocation,
          workSchedule,
          compensation,
          reportingManager,
          mentorName: reportingManager,
          mentorEmail,
          submissionDeadline,
          joiningLetterUrl: attachAutoOfferLetter ? "" : joiningLetterUrl,
          attachAutoOfferLetter,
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
          closeOnboardingModal()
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
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                {app.resumeUrl && (
                  <a
                    href={app.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-semibold rounded-lg text-xs transition-colors shadow-2xs"
                  >
                    <FileText className="w-3.5 h-3.5 text-blue-600" />
                    <span>Open Resume / CV</span>
                    <ExternalLink className="w-3 h-3 text-blue-500" />
                  </a>
                )}

                {app.githubUrl && (
                  <a
                    href={app.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#475569] hover:text-[#0F172A] inline-flex items-center gap-1 bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 rounded-lg"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {app.linkedinUrl && (
                  <a
                    href={app.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#475569] hover:text-[#0F172A] inline-flex items-center gap-1 bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 rounded-lg"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {app.portfolioUrl && (
                  <a
                    href={app.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#475569] hover:text-[#0F172A] inline-flex items-center gap-1 bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 rounded-lg"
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

              {/* Action Buttons Row */}
              <div className="flex items-center gap-2">
                {/* Onboarding Email Trigger Button */}
                <button
                  type="button"
                  onClick={() => openOnboardingModal(app)}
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
            <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative border border-[#E2E8F0]">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <div>
                    <span className="text-[11px] font-mono text-emerald-600 font-bold uppercase tracking-wider">
                      Candidate Acceptance &amp; Onboarding
                    </span>
                    <h2 className="text-xl font-bold font-heading text-[#0F172A]">
                      Dispatch Onboarding Welcome Email
                    </h2>
                </div>
                <button
                  onClick={closeOnboardingModal}
                  className="text-[#64748B] hover:text-[#0F172A] font-bold text-xl p-1 cursor-pointer"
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
                    {/* Candidate Summary Card */}
                    <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0] space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">CANDIDATE:</span>
                        <strong className="text-[#0F172A]">{onboardingCandidate.name}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">EMAIL:</span>
                        <span className="text-[#2563EB] font-mono font-medium">{onboardingCandidate.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">ROLE / TYPE:</span>
                        <span className="text-[#0F172A] font-semibold">
                          {onboardingCandidate.roleTitle} ({onboardingCandidate.type})
                        </span>
                      </div>
                    </div>

                    {/* Grid of Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="space-y-1">
                        <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                          Internship / Track ID *
                        </label>
                        <input
                          type="text"
                          required
                          value={internshipId}
                          onChange={(e) => setInternshipId(e.target.value)}
                          placeholder="WOL-INT-2026-XXXX"
                          className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] font-mono focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                        />
                      </div>

                        <div className="space-y-1">
                          <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                            Department *
                          </label>
                          <input
                            type="text"
                            required
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            placeholder="Software Engineering & Product Development"
                            className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                            Start Date *
                          </label>
                          <input
                            type="text"
                            required
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            placeholder="e.g. Next Monday / June 1, 2026"
                            className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                            End Date / Duration *
                          </label>
                          <input
                            type="text"
                            required
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            placeholder="e.g. August 31, 2026 (3 Months)"
                            className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                            Duration *
                          </label>
                          <input
                            type="text"
                            required
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            placeholder="e.g. 12 Weeks (3 Months)"
                            className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                            Working Mode *
                          </label>
                          <input
                            type="text"
                            required
                            value={workMode}
                            onChange={(e) => setWorkMode(e.target.value)}
                            placeholder="Remote / On-site / Hybrid"
                            className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                            Work Location *
                          </label>
                          <input
                            type="text"
                            required
                            value={workLocation}
                            onChange={(e) => setWorkLocation(e.target.value)}
                            placeholder="Remote / Indore Engineering Hub"
                            className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                            Compensation / Stipend *
                          </label>
                          <input
                            type="text"
                            required
                            value={compensation}
                            onChange={(e) => setCompensation(e.target.value)}
                            placeholder="Unpaid Practical Mentorship Track"
                            className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                            Working Schedule *
                          </label>
                          <input
                            type="text"
                            required
                            value={workSchedule}
                            onChange={(e) => setWorkSchedule(e.target.value)}
                            placeholder="Monday – Friday, 10:00 AM – 6:00 PM IST"
                            className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                            Reporting Manager / Lead *
                          </label>
                          <input
                            type="text"
                            required
                            value={reportingManager}
                            onChange={(e) => setReportingManager(e.target.value)}
                            placeholder="Siddharth Roy (Senior Engineering Lead)"
                            className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>

                        <div className="space-y-1 sm:col-span-2">
                          <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                            Agreement Submission Deadline *
                          </label>
                          <input
                            type="text"
                            required
                            value={submissionDeadline}
                            onChange={(e) => setSubmissionDeadline(e.target.value)}
                            placeholder="e.g. Within 3 business days / Friday 6 PM"
                            className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                          />
                        </div>
                      </div>

                        {/* Auto-Generate & Attach Dynamic Offer Letter Section */}
                        <div className="space-y-3 pt-3 border-t border-[#E2E8F0]">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                              Offer / Joining Letter Attachment (PDF)
                            </label>
                            <span
                              className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                                attachAutoOfferLetter
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : joiningLetterUrl
                                  ? "bg-blue-50 text-blue-700 border-blue-200"
                                  : "bg-slate-100 text-slate-600 border-slate-200"
                              }`}
                            >
                              {attachAutoOfferLetter
                                ? "Auto-Generated PDF Attached"
                                : joiningLetterUrl
                                ? "Custom PDF Attached"
                                : "No File Attached"}
                            </span>
                          </div>

                          {/* Primary Action Buttons: Auto-Generate Dynamic Letter + Preview/Download + Upload Custom */}
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={handleGenerateOfferLetter}
                              disabled={generatingLetter}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B1F44] hover:bg-[#132D5E] disabled:opacity-60 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
                            >
                              {generatingLetter ? (
                                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D4AF6A]" />
                              ) : (
                                <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" />
                              )}
                              <span>
                                {generatingLetter
                                  ? "Generating Letter..."
                                  : generatedPreviewUrl
                                  ? "Regenerate & Attach Letter"
                                  : "Auto-Generate & Attach Offer Letter"}
                              </span>
                            </button>

                            <a
                              href={
                                generatedPreviewUrl ||
                                `/api/admin/offer-letter?name=${encodeURIComponent(onboardingCandidate.name)}&email=${encodeURIComponent(onboardingCandidate.email)}&phone=${encodeURIComponent(onboardingCandidate.phone || "+91 98765 43210")}&role=${encodeURIComponent(onboardingCandidate.roleTitle)}&referenceId=${encodeURIComponent(internshipId)}&startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}&duration=${encodeURIComponent(duration)}&workMode=${encodeURIComponent(workMode)}&workLocation=${encodeURIComponent(workLocation)}&compensation=${encodeURIComponent(compensation)}&deadline=${encodeURIComponent(submissionDeadline)}`
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#EFF6FF] hover:bg-blue-100 text-[#1D4ED8] border border-blue-200 text-xs font-semibold rounded-xl transition-colors"
                            >
                              <span>Preview PDF</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>

                            {generatedPreviewUrl && (
                              <a
                                href={generatedPreviewUrl}
                                download={`Wolvexis_Offer_Letter_${onboardingCandidate.name.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`}
                                className="inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold rounded-xl transition-colors"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>Download</span>
                              </a>
                            )}

                            <label className="px-3 py-2 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] text-xs font-semibold rounded-xl border border-[#CBD5E1] cursor-pointer inline-flex items-center gap-1.5 shrink-0 shadow-2xs">
                              <FileText className="w-3.5 h-3.5 text-[#64748B]" />
                              <span>{uploadingLetter ? "Uploading..." : "Upload Custom PDF"}</span>
                              <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                className="hidden"
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    handleJoiningLetterUpload(e.target.files[0])
                                  }
                                }}
                              />
                            </label>
                          </div>

                          {/* Custom URL Fallback / Status Feedback */}
                          {attachAutoOfferLetter ? (
                            <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center justify-between gap-2 text-[11px] text-emerald-900">
                              <div className="flex items-center gap-2 min-w-0">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                <span className="truncate font-medium">
                                  Dynamic 2-page Offer Letter &amp; Terms PDF ({internshipId}) will be generated and attached automatically on send.
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-1.5">
                              <input
                                type="url"
                                placeholder="Custom PDF URL (or click Auto-Generate Offer Letter above)"
                                value={joiningLetterUrl}
                                onChange={(e) => {
                                  setJoiningLetterUrl(e.target.value)
                                  setAttachAutoOfferLetter(!e.target.value.trim())
                                }}
                                className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] font-mono focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                              />
                              {joiningLetterFileName && (
                                <p className="text-[11px] text-emerald-700 flex items-center gap-1">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Custom file attached: {joiningLetterFileName}</span>
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        <p className="text-[11px] text-[#64748B] leading-relaxed pt-1">
                          Clicking below will dispatch the official Wolvexis Onboarding Welcome Email with attached Offer Letter &amp; Agreement PDF to <strong className="text-[#0F172A]">{onboardingCandidate.email}</strong>, automatically updating their status to &quot;Accepted&quot;.
                        </p>

                        <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
                          <button
                            type="button"
                            onClick={closeOnboardingModal}
                            className="px-4 py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={sendingOnboarding || generatingLetter}
                            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs inline-flex items-center gap-2 cursor-pointer transition-colors"
                          >
                            {sendingOnboarding
                              ? "Generating PDF & Sending..."
                              : "Send Onboarding Email + Offer Letter"}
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
