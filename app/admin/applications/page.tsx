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
  Eye,
  Pencil,
  Pencil,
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
  const [issueDate, setIssueDate] = useState("")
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
    setIssueDate(
      new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    )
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
          issueDate,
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
  const [certPeriod, setCertPeriod] = useState("")
  const [certIssueDate, setCertIssueDate] = useState("")
  const [certMentor, setCertMentor] = useState("Siddharth Roy (Senior Systems Lead)")
  const [certSkills, setCertSkills] = useState("TypeScript, React, Architecture Review, Git Workflows")
  const [attachCertPdf, setAttachCertPdf] = useState(true)
  const [generatingCertPdf, setGeneratingCertPdf] = useState(false)
  const [certPreviewUrl, setCertPreviewUrl] = useState("")
  const [sendingCert, setSendingCert] = useState(false)
  const [certSuccessMessage, setCertSuccessMessage] = useState("")

  const closeCertificateModal = () => {
    if (certPreviewUrl) {
      URL.revokeObjectURL(certPreviewUrl)
    }
    setCertPreviewUrl("")
    setCertificateCandidate(null)
  }

  // Edit Candidate Application Modal state (text & URL fields only)
  const [editingCandidate, setEditingCandidate] = useState<ApplicationItem | null>(null)
  const [editName, setEditName] = useState("")
  const [editEmail, setEditEmail] = useState("")
  const [editPhone, setEditPhone] = useState("")
  const [editRoleTitle, setEditRoleTitle] = useState("")
  const [editType, setEditType] = useState<"job" | "internship">("internship")
  const [editResumeUrl, setEditResumeUrl] = useState("")
  const [editGithubUrl, setEditGithubUrl] = useState("")
  const [editLinkedinUrl, setEditLinkedinUrl] = useState("")
  const [editPortfolioUrl, setEditPortfolioUrl] = useState("")
  const [editCoverLetter, setEditCoverLetter] = useState("")
  const [savingEdit, setSavingEdit] = useState(false)
  const [editErrorMsg, setEditErrorMsg] = useState("")
  const [editSuccessMsg, setEditSuccessMsg] = useState("")

  const openEditModal = (app: ApplicationItem) => {
    setEditingCandidate(app)
    setEditName(app.name || "")
    setEditEmail(app.email || "")
    setEditPhone(app.phone || "")
    setEditRoleTitle(app.roleTitle || "")
    setEditType(app.type || "internship")
    setEditResumeUrl(app.resumeUrl || "")
    setEditGithubUrl(app.githubUrl || "")
    setEditLinkedinUrl(app.linkedinUrl || "")
    setEditPortfolioUrl(app.portfolioUrl || "")
    setEditCoverLetter(app.coverLetter || "")
    setEditErrorMsg("")
    setEditSuccessMsg("")
  }

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCandidate) return
    setSavingEdit(true)
    setEditErrorMsg("")
    setEditSuccessMsg("")

    try {
      const res = await fetch("/api/admin/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingCandidate._id,
          name: editName,
          email: editEmail,
          phone: editPhone,
          roleTitle: editRoleTitle,
          type: editType,
          resumeUrl: editResumeUrl,
          githubUrl: editGithubUrl,
          linkedinUrl: editLinkedinUrl,
          portfolioUrl: editPortfolioUrl,
          coverLetter: editCoverLetter,
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to save application changes.")
      }

      const updated: ApplicationItem = json.application || {
        ...editingCandidate,
        name: editName.trim(),
        email: editEmail.trim().toLowerCase(),
        phone: editPhone.trim(),
        roleTitle: editRoleTitle.trim(),
        type: editType,
        resumeUrl: editResumeUrl.trim(),
        githubUrl: editGithubUrl.trim(),
        linkedinUrl: editLinkedinUrl.trim(),
        portfolioUrl: editPortfolioUrl.trim(),
        coverLetter: editCoverLetter.trim(),
      }

      setEditingCandidate(updated)
      setApplications((prev) =>
        prev.map((item) => (item._id === editingCandidate._id ? updated : item))
      )
      if (viewingCandidate && viewingCandidate._id === editingCandidate._id) {
        setViewingCandidate(updated)
      }
      setEditSuccessMsg("Candidate application updated successfully.")
    } catch (err: any) {
      setEditErrorMsg(err.message || "Unable to save application updates.")
    } finally {
      setSavingEdit(false)
    }
  }

  // Edit Candidate Application Modal state (text & URL fields only)
  const [editingCandidate, setEditingCandidate] = useState<ApplicationItem | null>(null)
  const [editName, setEditName] = useState("")
  const [editEmail, setEditEmail] = useState("")
  const [editPhone, setEditPhone] = useState("")
  const [editRoleTitle, setEditRoleTitle] = useState("")
  const [editType, setEditType] = useState<"job" | "internship">("internship")
  const [editResumeUrl, setEditResumeUrl] = useState("")
  const [editGithubUrl, setEditGithubUrl] = useState("")
  const [editLinkedinUrl, setEditLinkedinUrl] = useState("")
  const [editPortfolioUrl, setEditPortfolioUrl] = useState("")
  const [editCoverLetter, setEditCoverLetter] = useState("")
  const [savingEdit, setSavingEdit] = useState(false)
  const [editErrorMsg, setEditErrorMsg] = useState("")
  const [editSuccessMsg, setEditSuccessMsg] = useState("")

  const openEditModal = (app: ApplicationItem) => {
    setEditingCandidate(app)
    setEditName(app.name || "")
    setEditEmail(app.email || "")
    setEditPhone(app.phone || "")
    setEditRoleTitle(app.roleTitle || "")
    setEditType(app.type || "internship")
    setEditResumeUrl(app.resumeUrl || "")
    setEditGithubUrl(app.githubUrl || "")
    setEditLinkedinUrl(app.linkedinUrl || "")
    setEditPortfolioUrl(app.portfolioUrl || "")
    setEditCoverLetter(app.coverLetter || "")
    setEditErrorMsg("")
    setEditSuccessMsg("")
  }

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCandidate) return
    setSavingEdit(true)
    setEditErrorMsg("")
    setEditSuccessMsg("")

    try {
      const res = await fetch("/api/admin/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingCandidate._id,
          name: editName,
          email: editEmail,
          phone: editPhone,
          roleTitle: editRoleTitle,
          type: editType,
          resumeUrl: editResumeUrl,
          githubUrl: editGithubUrl,
          linkedinUrl: editLinkedinUrl,
          portfolioUrl: editPortfolioUrl,
          coverLetter: editCoverLetter,
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to save application changes.")
      }

      const updated: ApplicationItem = json.application || {
        ...editingCandidate,
        name: editName.trim(),
        email: editEmail.trim().toLowerCase(),
        phone: editPhone.trim(),
        roleTitle: editRoleTitle.trim(),
        type: editType,
        resumeUrl: editResumeUrl.trim(),
        githubUrl: editGithubUrl.trim(),
        linkedinUrl: editLinkedinUrl.trim(),
        portfolioUrl: editPortfolioUrl.trim(),
        coverLetter: editCoverLetter.trim(),
      }

      setEditingCandidate(updated)
      setApplications((prev) =>
        prev.map((item) => (item._id === editingCandidate._id ? updated : item))
      )
      if (viewingCandidate && viewingCandidate._id === editingCandidate._id) {
        setViewingCandidate(updated)
      }
      setEditSuccessMsg("Candidate application updated successfully.")
    } catch (err: any) {
      setEditErrorMsg(err.message || "Unable to save application updates.")
    } finally {
      setSavingEdit(false)
    }
  }

  // View Application Details Modal state
  const [viewingCandidate, setViewingCandidate] = useState<ApplicationItem | null>(null)
  const [detailMentor, setDetailMentor] = useState("")
  const [detailNotes, setDetailNotes] = useState("")
  const [savingDetails, setSavingDetails] = useState(false)
  const [detailsSavedMsg, setDetailsSavedMsg] = useState("")

  const openDetailsModal = (app: ApplicationItem) => {
    setViewingCandidate(app)
    setDetailMentor(app.mentorAssigned || "")
    setDetailNotes(app.internalNotes || "")
    setDetailsSavedMsg("")
  }

  const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!viewingCandidate) return
    setSavingDetails(true)
    setDetailsSavedMsg("")
    try {
      const res = await fetch("/api/admin/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: viewingCandidate._id,
          status: viewingCandidate.status,
          mentorAssigned: detailMentor,
          internalNotes: detailNotes,
        }),
      })
      const json = await res.json()
      if (res.ok && json.success) {
        const updated = json.application || {
          ...viewingCandidate,
          mentorAssigned: detailMentor,
          internalNotes: detailNotes,
        }
        setViewingCandidate(updated)
        setApplications((prev) =>
          prev.map((item) =>
            item._id === viewingCandidate._id ? updated : item
          )
        )
        setDetailsSavedMsg("Details & mentor notes saved.")
      }
    } catch (err) {
      console.error(err)
    } finally {
      setSavingDetails(false)
    }
  }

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
          issueDate,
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
    if (certPreviewUrl) {
      URL.revokeObjectURL(certPreviewUrl)
    }
    const generatedId = `WVX-2026-${app.referenceId.replace(/[^a-zA-Z0-9]/g, "").slice(-6).toUpperCase()}`
    const todayFormatted = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
    const startFormatted = new Date(app.createdAt).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
    setCertId(generatedId)
    setCertPeriod(`${startFormatted} to ${todayFormatted}`)
    setCertIssueDate(todayFormatted)
    setCertMentor(app.mentorAssigned || "Siddharth Roy (Senior Systems Lead)")
    setCertSkills(
      app.roleTitle.toLowerCase().includes("designer")
        ? "Figma, Design Tokens, User Journey Mapping, Design Systems"
        : "TypeScript, Full-Stack Architecture, Code Review, Git Sprints"
    )
    setAttachCertPdf(true)
    setCertPreviewUrl("")
    setCertificateCandidate(app)
    setCertSuccessMessage("")
  }

  const handleGenerateCertificatePdf = async () => {
    if (!certificateCandidate) return
    setGeneratingCertPdf(true)
    try {
      const res = await fetch("/api/admin/certificate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          certificateId: certId,
          candidateName: certificateCandidate.name,
          trackTitle: certificateCandidate.roleTitle,
          internshipPeriod: certPeriod,
          issueDate: certIssueDate,
        }),
      })
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || "Failed to generate certificate PDF.")
      }
      const blob = await res.blob()
      if (certPreviewUrl) {
        URL.revokeObjectURL(certPreviewUrl)
      }
      setCertPreviewUrl(URL.createObjectURL(blob))
      setAttachCertPdf(true)
    } catch (e: any) {
      alert(e.message || "Error generating certificate PDF")
    } finally {
      setGeneratingCertPdf(false)
    }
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
          internshipPeriod: certPeriod,
          mentorName: certMentor,
          skillsVerified: certSkills,
          issueDate: certIssueDate,
          attachCertificatePdf: attachCertPdf,
        }),
      })

      const json = await res.json()
      if (res.ok && json.success) {
        setCertSuccessMessage(
          `Official Certificate of Completion [${certId}] successfully sent to ${certificateCandidate.email}!`
        )
        setTimeout(() => {
          closeCertificateModal()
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
          <p className="text-xs text-[#64748B] mt-0.5">
            Review resumes and code repositories, update milestones, and dispatch onboarding letters or certificates.
          </p>
        </div>

        <button
          onClick={fetchApplications}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#CBD5E1] rounded-full text-xs font-semibold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer shadow-2xs self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Type filter */}
          <div className="flex items-center gap-1 bg-[#F1F5F9] p-1 rounded-xl">
            {["all", "internship", "job"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  typeFilter === t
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
            className="px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs font-semibold text-[#334155] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          >
            <option value="all">All Statuses</option>
            <option value="submitted">Submitted</option>
            <option value="under_review">Under Review</option>
            <option value="interview">Interview</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search name, email, role, or ref ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
      </div>

      {/* Clean Candidate Table Container */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
        {/* Table Title & Quick Pipeline Counts */}
        <div className="bg-[#F8FAFC] px-5 sm:px-6 py-3.5 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#2563EB]" />
            <h2 className="text-sm font-heading font-bold text-[#0F172A]">
              Candidate Pipeline
            </h2>
            <span className="text-xs font-mono text-[#64748B] bg-white border border-[#E2E8F0] px-2 py-0.5 rounded-full">
              {filtered.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
            {[
              { key: "submitted", label: "Submitted", cls: "text-amber-700 bg-amber-50 border-amber-200" },
              { key: "under_review", label: "Review", cls: "text-blue-700 bg-blue-50 border-blue-200" },
              { key: "interview", label: "Interview", cls: "text-purple-700 bg-purple-50 border-purple-200" },
              { key: "accepted", label: "Accepted", cls: "text-emerald-700 bg-emerald-50 border-emerald-200" },
            ].map((pill) => {
              const count = applications.filter((a) => a.status === pill.key).length
              const isSelected = statusFilter === pill.key
              return (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => setStatusFilter(isSelected ? "all" : pill.key)}
                  className={`px-2.5 py-0.5 rounded-full border transition-all cursor-pointer ${pill.cls} ${
                    isSelected ? "ring-2 ring-[#2563EB]/40 font-bold" : "opacity-85 hover:opacity-100"
                  }`}
                >
                  {pill.label}: {count}
                </button>
              )
            })}
          </div>
        </div>

        {/* Desktop Clean Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F1F5F9]/70 border-b border-[#E2E8F0] text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                <th className="py-3 pl-6 pr-3 w-12">#</th>
                <th className="py-3 px-3">Candidate</th>
                <th className="py-3 px-3">Role &amp; Track</th>
                <th className="py-3 px-3">Contact &amp; Links</th>
                <th className="py-3 px-3 w-40">Status</th>
                <th className="py-3 pl-3 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-xs">
              {loading && applications.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center font-mono text-[#64748B]">
                    Loading candidate applications...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center space-y-2">
                    <p className="font-mono text-[#64748B]">No candidate applications match the selected criteria.</p>
                    {(typeFilter !== "all" || statusFilter !== "all" || search) && (
                      <button
                        type="button"
                        onClick={() => {
                          setTypeFilter("all")
                          setStatusFilter("all")
                          setSearch("")
                        }}
                        className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
                      >
                        Reset all filters
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                filtered.map((app, idx) => (
                  <tr
                    key={app._id}
                    className="hover:bg-[#F8FAFC]/90 transition-colors group"
                  >
                    {/* Index */}
                    <td className="py-4 pl-6 pr-3 font-mono text-[#94A3B8] tabular-nums align-middle">
                      {String(idx + 1).padStart(2, "0")}
                    </td>

                    {/* Candidate Name & Ref */}
                    <td className="py-4 px-3 align-middle">
                      <div className="space-y-1">
                        <button
                          type="button"
                          onClick={() => openDetailsModal(app)}
                          className="font-bold text-sm text-[#0F172A] hover:text-[#2563EB] transition-colors text-left cursor-pointer block"
                        >
                          {app.name}
                        </button>
                        <div className="flex items-center gap-2">
                          <span className="text-[10.5px] font-mono text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded font-semibold">
                            {app.referenceId}
                          </span>
                          <span className="text-[10.5px] font-mono text-[#94A3B8]">
                            {new Date(app.createdAt).toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "short",
                            })}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Role & Type */}
                    <td className="py-4 px-3 align-middle">
                      <div className="space-y-1">
                        <div className="font-semibold text-[#0F172A] leading-snug">
                          {app.roleTitle}
                        </div>
                        <span
                          className={`inline-block text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                            app.type === "internship"
                              ? "bg-amber-50 text-amber-800 border border-amber-200"
                              : "bg-purple-50 text-purple-800 border border-purple-200"
                          }`}
                        >
                          {app.type}
                        </span>
                      </div>
                    </td>

                    {/* Contact & Quick Links */}
                    <td className="py-4 px-3 align-middle">
                      <div className="space-y-1.5">
                        <div className="flex flex-col">
                          <a
                            href={`mailto:${app.email}`}
                            className="text-[#2563EB] hover:underline font-mono text-[11px] truncate max-w-[210px]"
                          >
                            {app.email}
                          </a>
                          {app.phone && (
                            <span className="text-[11px] font-mono text-[#64748B]">
                              {app.phone}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {app.resumeUrl && (
                            <a
                              href={app.resumeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-semibold rounded-md text-[11px] transition-colors"
                              title="Open Candidate Resume / CV"
                            >
                              <FileText className="w-3 h-3" />
                              <span>Resume</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                          {app.githubUrl && (
                            <a
                              href={app.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2 py-0.5 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] rounded-md text-[11px] font-medium"
                            >
                              GitHub ↗
                            </a>
                          )}
                          {app.linkedinUrl && (
                            <a
                              href={app.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2 py-0.5 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] rounded-md text-[11px] font-medium"
                            >
                              LinkedIn ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Inline Status Select */}
                    <td className="py-4 px-3 align-middle">
                      <select
                        value={app.status}
                        onChange={(e) => handleUpdateStatus(app._id, e.target.value)}
                        className={`w-full text-[11px] font-mono font-bold uppercase px-2.5 py-1.5 rounded-full border cursor-pointer focus:outline-none ${
                          app.status === "accepted"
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
                    </td>

                    {/* Quick Action Buttons */}
                    <td className="py-4 pl-3 pr-6 align-middle text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openDetailsModal(app)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] text-[11px] font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
                          title="View full application & notes"
                        >
                          <Eye className="w-3 h-3 text-[#2563EB]" />
                          <span>Details</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditModal(app)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
                          title="Edit candidate application details"
                        >
                          <Pencil className="w-3 h-3 text-amber-700" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openOnboardingModal(app)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#0B1F44] hover:bg-[#153268] text-white text-[11px] font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                          title="Send onboarding email + dynamic offer letter"
                        >
                          <Send className="w-3 h-3 text-[#D4AF6A]" />
                          <span>Onboard</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openCertificateModal(app)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                          title="Award & send completion certificate"
                        >
                          <Award className="w-3 h-3 text-[#FDE68A]" />
                          <span>Cert</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile & Tablet Clean Compact Rows */}
        <div className="lg:hidden divide-y divide-[#E2E8F0]">
          {filtered.length === 0 ? (
            <div className="p-10 text-center text-[#94A3B8] font-mono text-xs">
              {loading ? "Loading candidate applications..." : "No candidate applications match the selected criteria."}
            </div>
          ) : (
            filtered.map((app) => (
              <div key={app._id} className="p-4 sm:p-5 space-y-3 hover:bg-[#F8FAFC] transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openDetailsModal(app)}
                        className="font-bold text-sm text-[#0F172A] hover:text-[#2563EB] text-left cursor-pointer"
                      >
                        {app.name}
                      </button>
                      <span className="text-[10px] font-mono text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded font-semibold">
                        {app.referenceId}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#334155]">
                      {app.roleTitle} &bull;{" "}
                      <span className="uppercase font-mono text-[10px] text-[#64748B]">
                        {app.type}
                      </span>
                    </p>
                    <p className="text-[11px] font-mono text-[#64748B] truncate">
                      {app.email} {app.phone ? `• ${app.phone}` : ""}
                    </p>
                  </div>

                  <select
                    value={app.status}
                    onChange={(e) => handleUpdateStatus(app._id, e.target.value)}
                    className={`shrink-0 text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none ${
                      app.status === "accepted"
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
                    <option value="under_review">Review</option>
                    <option value="interview">Interview</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                {/* Quick Links & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F1F5F9]">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    {app.resumeUrl && (
                      <a
                        href={app.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 border border-blue-200 text-blue-700 font-semibold rounded-lg"
                      >
                        <FileText className="w-3 h-3" />
                        <span>Resume ↗</span>
                      </a>
                    )}
                    {app.githubUrl && (
                      <a
                        href={app.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2 py-1 bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] rounded-lg"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openDetailsModal(app)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#F1F5F9] border border-[#CBD5E1] text-[#0F172A] text-[11px] font-semibold rounded-full cursor-pointer"
                    >
                      <Eye className="w-3 h-3 text-[#2563EB]" />
                      <span>Details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(app)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-50 border border-amber-300 text-amber-900 text-[11px] font-semibold rounded-full cursor-pointer"
                    >
                      <Pencil className="w-3 h-3 text-amber-700" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openOnboardingModal(app)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#0B1F44] text-white text-[11px] font-semibold rounded-full cursor-pointer"
                    >
                      <Send className="w-3 h-3 text-[#D4AF6A]" />
                      <span>Onboard</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openCertificateModal(app)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-700 text-white text-[11px] font-semibold rounded-full cursor-pointer"
                    >
                      <Award className="w-3 h-3 text-[#FDE68A]" />
                      <span>Cert</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Onboarding Welcome Email Modal (Stretched 2-to-3 Column Layout) */}
      {onboardingCandidate && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl lg:max-w-5xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl relative border border-[#E2E8F0]">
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
                {/* Candidate Summary Card (3-column strip on desktop) */}
                <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <span className="text-[10px] font-mono text-[#64748B] block">CANDIDATE</span>
                    <strong className="text-sm text-[#0F172A]">{onboardingCandidate.name}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#64748B] block">EMAIL</span>
                    <span className="text-[#2563EB] font-mono font-medium break-all">{onboardingCandidate.email}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#64748B] block">ROLE / TYPE</span>
                    <span className="text-[#0F172A] font-semibold">
                      {onboardingCandidate.roleTitle} ({onboardingCandidate.type})
                    </span>
                  </div>
                </div>

                {/* Grid of Fields (2 columns on tablet, 3 columns on desktop) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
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
                      Letter Issue Date *
                    </label>
                    <input
                      type="text"
                      required
                      value={issueDate}
                      onChange={(e) => setIssueDate(e.target.value)}
                      placeholder="DD/MM/YYYY"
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

                  <div className="space-y-1">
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
                      className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${attachAutoOfferLetter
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
                        `/api/admin/offer-letter?name=${encodeURIComponent(onboardingCandidate.name)}&email=${encodeURIComponent(onboardingCandidate.email)}&phone=${encodeURIComponent(onboardingCandidate.phone || "+91 98765 43210")}&role=${encodeURIComponent(onboardingCandidate.roleTitle)}&referenceId=${encodeURIComponent(internshipId)}&issueDate=${encodeURIComponent(issueDate)}&startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}&duration=${encodeURIComponent(duration)}&workMode=${encodeURIComponent(workMode)}&workLocation=${encodeURIComponent(workLocation)}&compensation=${encodeURIComponent(compensation)}&deadline=${encodeURIComponent(submissionDeadline)}`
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

      {/* Certificate of Completion Modal (2-Column Wide Layout + Dynamic PDF Generator) */}
      {certificateCandidate && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl relative border border-[#E2E8F0]">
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
                onClick={closeCertificateModal}
                className="text-[#64748B] hover:text-[#0F172A] font-bold text-xl p-1 cursor-pointer"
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
                <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <span className="text-[10px] font-mono text-[#64748B] block">RECIPIENT</span>
                    <strong className="text-sm text-[#0F172A]">{certificateCandidate.name}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#64748B] block">EMAIL</span>
                    <span className="text-[#2563EB] font-mono break-all">{certificateCandidate.email}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#64748B] block">TRACK</span>
                    <span className="text-[#0F172A] font-semibold">
                      {certificateCandidate.roleTitle}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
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

                  <div className="space-y-1">
                    <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                      Date of Issue *
                    </label>
                    <input
                      type="text"
                      required
                      value={certIssueDate}
                      onChange={(e) => setCertIssueDate(e.target.value)}
                      placeholder="02 October 2026"
                      className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                      Internship Period *
                    </label>
                    <input
                      type="text"
                      required
                      value={certPeriod}
                      onChange={(e) => setCertPeriod(e.target.value)}
                      placeholder="02 September 2026 to 02 October 2026"
                      className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                      Supervising Mentor *
                    </label>
                    <input
                      type="text"
                      required
                      value={certMentor}
                      onChange={(e) => setCertMentor(e.target.value)}
                      className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                      Verified Competencies &amp; Skills *
                    </label>
                    <input
                      type="text"
                      required
                      value={certSkills}
                      onChange={(e) => setCertSkills(e.target.value)}
                      className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>
                </div>

                {/* Auto-Generate & Attach Dynamic Certificate PDF Section */}
                <div className="space-y-3 pt-3 border-t border-[#E2E8F0]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                      Certificate PDF Attachment (Internship Certificate.pdf)
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={attachCertPdf}
                        onChange={(e) => setAttachCertPdf(e.target.checked)}
                        className="rounded border-[#CBD5E1] text-[#0B1F44]"
                      />
                      <span>Auto-Attach Generated PDF to Email</span>
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleGenerateCertificatePdf}
                      disabled={generatingCertPdf}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B1F44] hover:bg-[#132D5E] disabled:opacity-60 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      {generatingCertPdf ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D4AF6A]" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" />
                      )}
                      <span>
                        {generatingCertPdf
                          ? "Generating Certificate..."
                          : certPreviewUrl
                          ? "Regenerate Certificate PDF"
                          : "Auto-Generate Certificate PDF"}
                      </span>
                    </button>

                    <a
                      href={
                        certPreviewUrl ||
                        `/api/admin/certificate-pdf?certificateId=${encodeURIComponent(certId)}&name=${encodeURIComponent(certificateCandidate.name)}&trackTitle=${encodeURIComponent(certificateCandidate.roleTitle)}&period=${encodeURIComponent(certPeriod)}&issueDate=${encodeURIComponent(certIssueDate)}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#EFF6FF] hover:bg-blue-100 text-[#1D4ED8] border border-blue-200 text-xs font-semibold rounded-xl transition-colors"
                    >
                      <span>Preview Certificate PDF</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    {certPreviewUrl && (
                      <a
                        href={certPreviewUrl}
                        download={`Wolvexis_Certificate_${certificateCandidate.name.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold rounded-xl transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF</span>
                      </a>
                    )}
                  </div>

                  {attachCertPdf && (
                    <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center gap-2 text-[11px] text-emerald-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-medium">
                        Personalized Certificate PDF for <strong>{certificateCandidate.name}</strong> ({certPeriod}) will be generated and attached automatically.
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-relaxed">
                  Online verification URL included in email &amp; PDF: <span className="font-mono text-emerald-800 font-bold">/verify-certificate?id={certId}</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={closeCertificateModal}
                    className="px-4 py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={sendingCert || generatingCertPdf}
                    className="px-6 py-2.5 bg-[#0B1F44] hover:bg-[#153268] disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs inline-flex items-center gap-2 cursor-pointer"
                  >
                    {sendingCert ? "Generating PDF & Sending..." : "Dispatch Certificate + Attach PDF"}
                    <Award className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* View Application Details Modal */}
      {viewingCandidate && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setViewingCandidate(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative border border-[#E2E8F0]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono font-bold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded">
                    {viewingCandidate.referenceId}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${viewingCandidate.type === "internship"
                        ? "bg-amber-50 text-amber-800 border border-amber-200"
                        : "bg-purple-50 text-purple-800 border border-purple-200"
                      }`}
                  >
                    {viewingCandidate.type}
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    Applied: {new Date(viewingCandidate.createdAt).toLocaleString()}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#0F172A]">
                  {viewingCandidate.name}
                </h2>
                <p className="text-xs font-semibold text-[#475569]">
                  {viewingCandidate.roleTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewingCandidate(null)}
                className="text-[#64748B] hover:text-[#0F172A] font-bold text-xl p-1 cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Contact & Status Summary Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F8FAFC] p-4 rounded-2xl border border-[#E2E8F0] text-xs">
              <div>
                <span className="text-[10px] font-mono text-[#64748B] block">EMAIL</span>
                <a
                  href={`mailto:${viewingCandidate.email}`}
                  className="font-mono font-semibold text-[#2563EB] hover:underline break-all"
                >
                  {viewingCandidate.email}
                </a>
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#64748B] block">PHONE</span>
                <span className="font-mono font-semibold text-[#0F172A]">
                  {viewingCandidate.phone || "Not provided"}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#64748B] block mb-1">CURRENT STATUS</span>
                <select
                  value={viewingCandidate.status}
                  onChange={(e) => {
                    const nextStatus = e.target.value as ApplicationItem["status"]
                    setViewingCandidate({ ...viewingCandidate, status: nextStatus })
                    handleUpdateStatus(viewingCandidate._id, nextStatus)
                  }}
                  className="w-full text-xs font-mono font-bold uppercase px-2.5 py-1 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] cursor-pointer focus:outline-none"
                >
                  <option value="submitted">Submitted</option>
                  <option value="under_review">Under Review</option>
                  <option value="interview">Interview</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            {/* Candidate Links Bar */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase text-[#334155] block">
                Resume &amp; Profile Links
              </span>
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                {viewingCandidate.resumeUrl && (
                  <a
                    href={viewingCandidate.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-semibold rounded-xl transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Open Resume / CV</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {viewingCandidate.githubUrl && (
                  <a
                    href={viewingCandidate.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#334155] font-medium rounded-xl"
                  >
                    <span>GitHub Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {viewingCandidate.linkedinUrl && (
                  <a
                    href={viewingCandidate.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#334155] font-medium rounded-xl"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {viewingCandidate.portfolioUrl && (
                  <a
                    href={viewingCandidate.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#334155] font-medium rounded-xl"
                  >
                    <span>Portfolio / Live Work</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <a
                  href={`/careers/status?id=${encodeURIComponent(viewingCandidate.referenceId)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] font-mono font-medium rounded-xl"
                >
                  <span>Public Status Page</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Full Motivation / Cover Letter */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase text-[#334155] block">
                Problem Solving &amp; Motivation Note
              </span>
              <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl text-xs text-[#334155] leading-relaxed whitespace-pre-wrap">
                {viewingCandidate.coverLetter || "No motivation or project note was provided by the candidate."}
              </div>
            </div>

            {/* Mentor Assignment & Internal Notes Editor */}
            <form onSubmit={handleSaveDetails} className="space-y-3.5 pt-2 border-t border-[#E2E8F0] text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Assigned Mentor / Lead
                  </label>
                  <input
                    type="text"
                    value={detailMentor}
                    onChange={(e) => setDetailMentor(e.target.value)}
                    placeholder="e.g. Siddharth Roy (Senior Systems Lead)"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Internal Recruiter Notes
                  </label>
                  <input
                    type="text"
                    value={detailNotes}
                    onChange={(e) => setDetailNotes(e.target.value)}
                    placeholder="Evaluation notes, GitHub review, shortlist comments..."
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              {detailsSavedMsg && (
                <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{detailsSavedMsg}</span>
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E2E8F0]">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const target = viewingCandidate
                      setViewingCandidate(null)
                      openEditModal(target)
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    <Pencil className="w-3 h-3 text-amber-700" />
                    <span>Edit Application</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const target = viewingCandidate
                      setViewingCandidate(null)
                      openOnboardingModal(target)
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B1F44] hover:bg-[#153268] text-white text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    <Send className="w-3 h-3 text-[#D4AF6A]" />
                    <span>Open Onboarding Modal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const target = viewingCandidate
                      setViewingCandidate(null)
                      openCertificateModal(target)
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    <Award className="w-3.5 h-3.5 text-[#FDE68A]" />
                    <span>Send Certificate</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewingCandidate(null)}
                    className="px-4 py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={savingDetails}
                    className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    {savingDetails ? "Saving..." : "Save Notes"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          EDIT CANDIDATE APPLICATION MODAL (TEXT & FIELD DATA ONLY)
      ======================================================== */}
      {editingCandidate && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setEditingCandidate(null)}
        >
          <div
            className="bg-white border border-[#E2E8F0] rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-7 space-y-5 my-8 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded">
                    <Pencil className="w-3 h-3" />
                    <span>Edit Fields</span>
                  </span>
                  <span className="text-[11px] font-mono font-bold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded">
                    {editingCandidate.referenceId}
                  </span>
                </div>
                <h2 className="text-xl font-bold font-heading text-[#0F172A]">
                  Edit Candidate Details — {editingCandidate.name}
                </h2>
                <p className="text-xs text-[#64748B]">
                  Update candidate text details, applied role, profile URLs, and motivation note.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingCandidate(null)}
                className="text-[#64748B] hover:text-[#0F172A] font-bold text-xl p-1 cursor-pointer"
              >
                &times;
              </button>
            </div>

            {editErrorMsg && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-800 font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{editErrorMsg}</span>
              </div>
            )}

            {editSuccessMsg && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{editSuccessMsg}</span>
              </div>
            )}

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Application Type
                  </label>
                  <select
                    value={editType}
                    onChange={(e) => setEditType(e.target.value as "job" | "internship")}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    <option value="internship">Internship</option>
                    <option value="job">Full-Time Job</option>
                  </select>
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Applied Role / Track *
                  </label>
                  <input
                    type="text"
                    required
                    value={editRoleTitle}
                    onChange={(e) => setEditRoleTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <label className="font-mono font-semibold uppercase text-[#334155] text-[11px]">
                      Resume / CV URL *
                    </label>
                    {editResumeUrl && (
                      <a
                        href={editResumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                      >
                        <span>Open Link</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <input
                    type="text"
                    required
                    value={editResumeUrl}
                    onChange={(e) => setEditResumeUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={editGithubUrl}
                    onChange={(e) => setEditGithubUrl(e.target.value)}
                    placeholder="https://github.com/username"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={editLinkedinUrl}
                    onChange={(e) => setEditLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Portfolio / Live Work URL
                  </label>
                  <input
                    type="url"
                    value={editPortfolioUrl}
                    onChange={(e) => setEditPortfolioUrl(e.target.value)}
                    placeholder="https://portfolio.example.com"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Problem Solving &amp; Motivation Note
                  </label>
                  <textarea
                    rows={3}
                    value={editCoverLetter}
                    onChange={(e) => setEditCoverLetter(e.target.value)}
                    placeholder="Candidate motivation note or project summary..."
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setEditingCandidate(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0B1F44] hover:bg-[#153268] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer shadow-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span>{savingEdit ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          EDIT CANDIDATE APPLICATION MODAL (TEXT & FIELD DATA ONLY)
      ======================================================== */}
      {editingCandidate && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setEditingCandidate(null)}
        >
          <div
            className="bg-white border border-[#E2E8F0] rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-7 space-y-5 my-8 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded">
                    <Pencil className="w-3 h-3" />
                    <span>Edit Fields</span>
                  </span>
                  <span className="text-[11px] font-mono font-bold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded">
                    {editingCandidate.referenceId}
                  </span>
                </div>
                <h2 className="text-xl font-bold font-heading text-[#0F172A]">
                  Edit Candidate Details — {editingCandidate.name}
                </h2>
                <p className="text-xs text-[#64748B]">
                  Update candidate text details, applied role, profile URLs, and motivation note.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingCandidate(null)}
                className="text-[#64748B] hover:text-[#0F172A] font-bold text-xl p-1 cursor-pointer"
              >
                &times;
              </button>
            </div>

            {editErrorMsg && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-800 font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{editErrorMsg}</span>
              </div>
            )}

            {editSuccessMsg && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{editSuccessMsg}</span>
              </div>
            )}

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Application Type
                  </label>
                  <select
                    value={editType}
                    onChange={(e) => setEditType(e.target.value as "job" | "internship")}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    <option value="internship">Internship</option>
                    <option value="job">Full-Time Job</option>
                  </select>
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Applied Role / Track *
                  </label>
                  <input
                    type="text"
                    required
                    value={editRoleTitle}
                    onChange={(e) => setEditRoleTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <label className="font-mono font-semibold uppercase text-[#334155] text-[11px]">
                      Resume / CV URL *
                    </label>
                    {editResumeUrl && (
                      <a
                        href={editResumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                      >
                        <span>Open Link</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <input
                    type="text"
                    required
                    value={editResumeUrl}
                    onChange={(e) => setEditResumeUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={editGithubUrl}
                    onChange={(e) => setEditGithubUrl(e.target.value)}
                    placeholder="https://github.com/username"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={editLinkedinUrl}
                    onChange={(e) => setEditLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Portfolio / Live Work URL
                  </label>
                  <input
                    type="url"
                    value={editPortfolioUrl}
                    onChange={(e) => setEditPortfolioUrl(e.target.value)}
                    placeholder="https://portfolio.example.com"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Problem Solving &amp; Motivation Note
                  </label>
                  <textarea
                    rows={3}
                    value={editCoverLetter}
                    onChange={(e) => setEditCoverLetter(e.target.value)}
                    placeholder="Candidate motivation note or project summary..."
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setEditingCandidate(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0B1F44] hover:bg-[#153268] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer shadow-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span>{savingEdit ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
