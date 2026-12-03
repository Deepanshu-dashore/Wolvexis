"use client"

import React, { useState, useEffect, useRef, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Copy,
  Check,
  Send,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  UploadCloud,
  FileText,
  X,
  Loader2,
  GraduationCap,
  Sparkles,
  Link2,
} from "lucide-react"

const AVAILABLE_ROLES = [
  // Internships
  {
    title: "UI/UX Designer Intern",
    type: "internship",
    badge: "Internship (Unpaid Mentorship)",
    description: "Design systems, Figma tokens, responsive interfaces, and interactive prototypes.",
  },
  {
    title: "Frontend Developer Intern",
    type: "internship",
    badge: "Internship (Unpaid Mentorship)",
    description: "React 19, Redux Toolkit, TanStack Query, Tailwind CSS, and strict TypeScript.",
  },
  {
    title: "Next.js Developer Intern",
    type: "internship",
    badge: "Internship (Unpaid Mentorship)",
    description: "Next.js App Router, Server Actions, React Server Components, and Turbopack.",
  },
  {
    title: "MERN Stack Developer Intern",
    type: "internship",
    badge: "Internship (Unpaid Mentorship)",
    description: "MongoDB schemas, Express.js middleware, React 19 UI, and secure JWT authentication.",
  },
  {
    title: "Full-Stack Developer Intern",
    type: "internship",
    badge: "Internship (Unpaid Mentorship)",
    description: "End-to-end full-stack architectures, relational SQL, Next.js, and CI/CD pipelines.",
  },
  // Full-Time Roles
  {
    title: "Full-Stack Software Engineer",
    type: "job",
    badge: "Full-Time Position",
    description: "Distributed transaction pipelines, Next.js 16 core, and PostgreSQL query tuning.",
  },
  {
    title: "Backend Systems Engineer",
    type: "job",
    badge: "Full-Time Position",
    description: "High-concurrency Node.js microservices, Docker, Redis caching, and robust APIs.",
  },
]

function ApplyForm() {
  const searchParams = useSearchParams()
  const initialRole = searchParams.get("role") || ""

  const [roleTitle, setRoleTitle] = useState(initialRole || AVAILABLE_ROLES[0].title)
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")

  // Resume Upload (Cloudinary or Direct Link)
  const [resumeUrl, setResumeUrl] = useState("")
  const [resumeFileName, setResumeFileName] = useState("")
  const [resumeFileSize, setResumeFileSize] = useState<number | null>(null)
  const [uploadingResume, setUploadingResume] = useState(false)
  const [uploadError, setUploadError] = useState("")
  const [useManualLink, setUseManualLink] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Profiles & Motivation
  const [githubUrl, setGithubUrl] = useState("")
  const [linkedinUrl, setLinkedinUrl] = useState("")
  const [portfolioUrl, setPortfolioUrl] = useState("")
  const [coverLetter, setCoverLetter] = useState("")
  const [agreedPolicy, setAgreedPolicy] = useState(false)

  // Form Submission State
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

  const selectedRole = AVAILABLE_ROLES.find((r) => r.title === roleTitle) || AVAILABLE_ROLES[0]
  const isInternship = selectedRole.type === "internship"

  // Cloudinary File Upload Handler
  const handleFileUpload = async (file: File) => {
    setUploadError("")

    // Validate size (10MB limit)
    const MAX_SIZE = 10 * 1024 * 1024
    if (file.size > MAX_SIZE) {
      setUploadError("File exceeds the 10MB limit. Please upload a smaller document.")
      return
    }

    const validExtensions = [".pdf", ".doc", ".docx"]
    const lowerName = file.name.toLowerCase()
    const isValid = validExtensions.some((ext) => lowerName.endsWith(ext))

    if (!isValid) {
      setUploadError("Please upload a PDF, DOC, or DOCX document.")
      return
    }

    setUploadingResume(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("/api/upload/resume", {
        method: "POST",
        body: formData,
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to upload file to Cloudinary.")
      }

      setResumeUrl(data.url)
      setResumeFileName(data.fileName || file.name)
      setResumeFileSize(data.fileSize || file.size)
    } catch (err: any) {
      setUploadError(err.message || "Upload failed. Please try again or provide a direct link.")
    } finally {
      setUploadingResume(false)
    }
  }

  const handleFileDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault()
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0])
    }
  }

  const handleClearResume = () => {
    setResumeUrl("")
    setResumeFileName("")
    setResumeFileSize(null)
    setUploadError("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!fullName.trim()) {
      setError("Please provide your full legal or professional name.")
      return
    }

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.")
      return
    }

    if (!resumeUrl.trim()) {
      setError("Please upload your resume or provide a valid CV / portfolio URL.")
      return
    }

    if (!agreedPolicy) {
      setError("Please review and agree to our transparent evaluation guidelines.")
      return
    }

    setLoading(true)

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roleTitle: selectedRole.title,
          type: selectedRole.type,
          name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          resumeUrl: resumeUrl.trim(),
          githubUrl: githubUrl.trim(),
          linkedinUrl: linkedinUrl.trim(),
          portfolioUrl: portfolioUrl.trim(),
          coverLetter: coverLetter.trim(),
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit application.")
      }

      const host = typeof window !== "undefined" ? window.location.origin : ""
      const link = `${host}/careers/status?id=${encodeURIComponent(data.referenceId)}`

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

  // Success State View
  if (successData) {
    return (
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border-0 shadow-xl shadow-slate-200/60 p-8 sm:p-12 text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200 shadow-2xs">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-600">
              Application Successfully Logged
            </span>
            <h2 className="text-3xl font-bold font-heading text-[#0F172A] tracking-tight">
              Thank you, {fullName}!
            </h2>
            <p className="text-sm text-[#475569] max-w-lg mx-auto leading-relaxed">
              Your application for <strong className="text-[#0F172A]">{roleTitle}</strong> has been saved into our candidate pipeline. A confirmation email has been dispatched to <span className="font-mono text-[#0F172A] font-medium">{email}</span>.
            </p>
          </div>

          {/* Reference ID Card */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 text-left space-y-2">
            <div className="flex items-center justify-between text-xs text-[#64748B] font-mono">
              <span>APPLICATION REFERENCE ID</span>
              <span className="text-emerald-700 font-bold bg-emerald-100/70 border border-emerald-200 px-2 py-0.5 rounded text-[11px]">
                SUBMITTED
              </span>
            </div>
            <div className="font-mono text-xl sm:text-2xl font-bold text-[#0F172A] tracking-wider select-all">
              {successData.referenceId}
            </div>
          </div>

          {/* Shareable Link Box */}
          <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-5 text-left space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E40AF]">
                Live Status Tracking Link
              </span>
              <span className="text-[11px] text-[#3B82F6] font-mono">Bookmark or share</span>
            </div>
            <p className="text-xs text-[#1E3A8A] leading-relaxed">
              You can verify your evaluation stage, code review feedback, and mentor assignments anytime at this link:
            </p>

            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={successData.shareableLink}
                className="flex-1 bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-xs font-mono text-[#0F172A] truncate shadow-2xs focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold rounded-full transition-all shadow-2xs cursor-pointer whitespace-nowrap"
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
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-[#E2E8F0]">
            <Link
              href={`/careers/status?id=${encodeURIComponent(successData.referenceId)}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#0B1F44] hover:bg-[#153268] text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-xs"
            >
              <span>View Status Stepper</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D4AF6A]" />
            </Link>
            <Link
              href="/careers"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] text-xs font-semibold rounded-full transition-colors"
            >
              <span>Return to Careers</span>
            </Link>
          </div>
        </div>
        )
  }

        return (
              <div className="w-full bg-white rounded-3xl border-0 shadow-xl shadow-slate-200/50 overflow-hidden">
                {/* Clean Visual Header with Back Button on Left and Image on Right */}
                <div className="p-6 sm:p-10 border-b border-[#F1F5F9] bg-gradient-to-br from-white via-[#F8FAFC] to-[#EFF6FF]/40">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-3 max-w-xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          href="/careers"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-100 text-[#475569] hover:text-[#0F172A] text-xs font-semibold border border-[#E2E8F0] shadow-2xs transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Back to Careers</span>
                        </Link>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-mono font-medium border border-blue-100">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                          Candidate Application Portal
                        </span>
                      </div>

                      <div>
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#0F172A] tracking-tight">
                          Join the Engineering Team
                        </h1>
                        <p className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed">
                          Submit your candidate profile and resume. Applications are evaluated directly by engineering leads on authentic technical merit and software craftsmanship.
                        </p>
                      </div>
                    </div>

                    {/* Visual illustration / image badge */}
                    <div className="hidden md:flex items-center justify-center shrink-0">
                      <div className="relative w-36 h-28 lg:w-44 lg:h-32 rounded-2xl overflow-hidden shadow-xs border border-slate-100 bg-slate-50">
                        <Image
                          src="/images/join-us-card.jpg"
                          alt="Software engineering collaboration and mentorship at Wolvexis Technologies"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-7">
                  {error && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-xs sm:text-sm flex items-start gap-3">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* SECTION 1: ROLE SELECTION */}
                  <div className="space-y-3 pb-6 border-b border-[#E2E8F0]">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-mono font-bold uppercase text-[#0F172A] tracking-wider block">
                        1. Desired Track / Role *
                      </label>
                      <span
                        className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full font-semibold ${isInternship
                            ? "bg-amber-50 text-amber-800 border border-amber-200"
                            : "bg-blue-50 text-blue-800 border border-blue-200"
                          }`}
                      >
                        {selectedRole.badge}
                      </span>
                    </div>

                    <div className="relative">
                      <select
                        value={roleTitle}
                        onChange={(e) => setRoleTitle(e.target.value)}
                        className="w-full appearance-none px-4 py-3 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs sm:text-sm font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20 pr-10 cursor-pointer shadow-2xs"
                      >
                        {AVAILABLE_ROLES.map((r) => (
                          <option key={r.title} value={r.title}>
                            {r.title} — {r.badge}
                          </option>
                        ))}
                      </select>
                    </div>

                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {selectedRole.description}
                    </p>

                    {/* Internship Transparency Disclosure */}
                    {isInternship && (
                      <div className="p-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl text-xs text-[#92400E] space-y-1">
                        <span className="font-bold flex items-center gap-1.5 uppercase tracking-wider">
                          <GraduationCap className="w-3.5 h-3.5 text-amber-700" />
                          <span>Transparent Mentorship Notice:</span>
                        </span>
                        <p className="leading-relaxed">
                          This position is an <strong>unpaid practical learning &amp; engineering mentorship track</strong>. You will participate in real sprint reviews, submit pull requests, and receive an official verifiable Certificate of Completion. We never charge any training or registration fees.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* SECTION 2: PERSONAL DETAILS */}
                  <div className="space-y-4 pb-6 border-b border-[#E2E8F0]">
                    <label className="text-xs font-mono font-bold uppercase text-[#0F172A] tracking-wider block">
                      2. Personal &amp; Contact Details *
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <span className="text-xs text-[#475569] font-medium">Full Legal / Professional Name *</span>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Aman Sharma"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full px-4 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#94A3B8] rounded-xl text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20 shadow-2xs"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-xs text-[#475569] font-medium">Email Address (Notifications) *</span>
                        <input
                          type="email"
                          required
                          placeholder="e.g. aman@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#94A3B8] rounded-xl text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20 shadow-2xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs text-[#475569] font-medium">Phone Number (Optional WhatsApp / Call)</span>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#94A3B8] rounded-xl text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20 shadow-2xs"
                      />
                    </div>
                  </div>

                  {/* SECTION 3: RESUME UPLOAD (CLOUDINARY POWERED) */}
                  <div className="space-y-3 pb-6 border-b border-[#E2E8F0]">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-mono font-bold uppercase text-[#0F172A] tracking-wider block">
                        3. Resume / Curriculum Vitae *
                      </label>
                      <button
                        type="button"
                        onClick={() => setUseManualLink(!useManualLink)}
                        className="text-xs text-[#2563EB] hover:underline font-semibold cursor-pointer"
                      >
                        {useManualLink ? "Switch to File Upload" : "Or provide a direct URL"}
                      </button>
                    </div>

                    {/* Manual Link Input */}
                    {useManualLink ? (
                        <div className="space-y-1.5">
                          <div className="relative">
                            <Link2 className="w-4 h-4 text-[#8C94A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="url"
                              placeholder="https://drive.google.com/file/d/... or personal CV link"
                              value={resumeUrl}
                              onChange={(e) => setResumeUrl(e.target.value)}
                              className="w-full h-11 pl-10 pr-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 shadow-2xs"
                            />
                          </div>
                          <p className="text-[11px] text-[#64748B]">
                            Ensure your Google Drive or Dropbox link is set to &ldquo;Anyone with the link can view&rdquo;.
                          </p>
                        </div>
                        ) : (
            /* Sleek Single-Line Input Sized Resume Uploader */
                          <div className="space-y-1.5">
                            {resumeUrl ? (
                /* Uploaded State - Single Line Input Height */
                                  <div className="w-full h-11 px-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center justify-between gap-3 text-xs shadow-2xs">
                                    <div className="flex items-center gap-2 min-w-0">
                                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                      <span className="font-semibold text-[#0F172A] truncate">
                                        {resumeFileName || "Uploaded Resume.pdf"}
                                      </span>
                                      {resumeFileSize && (
                                        <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded shrink-0">
                                          {(resumeFileSize / 1024).toFixed(0)} KB
                                        </span>
                                      )}
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                      <a
                                        href={resumeUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-2.5 py-1 bg-white border border-emerald-200 text-emerald-800 text-[11px] font-semibold rounded-lg hover:bg-emerald-100/50 transition-colors inline-flex items-center gap-1 shadow-2xs"
                                      >
                                        <span>Preview</span>
                                        <ExternalLink className="w-3 h-3" />
                                      </a>
                                      <button
                                        type="button"
                                        onClick={handleClearResume}
                                        className="p-1 text-[#64748B] hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                                        title="Remove resume"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                  ) : (
                                  /* Ready / Uploading State - Single Line Input Height */
                                  <label
                                    htmlFor="resume-file-input"
                                    onDragOver={(e) => e.preventDefault()}
                                    onDrop={handleFileDrop}
                                    className={`w-full h-11 px-3.5 bg-[#F8FAFC] border rounded-xl flex items-center justify-between gap-3 text-xs transition-all shadow-2xs ${
                                      uploadingResume
                                        ? "border-[#2563EB] bg-[#EFF6FF]/50 cursor-wait pointer-events-none"
                                        : "border-[#CBD5E1] hover:border-[#2563EB] hover:bg-white cursor-pointer"
                                    }`}
                                  >
                                    <input
                                      id="resume-file-input"
                                      ref={fileInputRef}
                                      type="file"
                                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                      disabled={uploadingResume}
                                      className="sr-only"
                                      onChange={(e) => {
                                        const selectedFile = e.target.files?.[0]
                                        if (selectedFile) {
                                          handleFileUpload(selectedFile)
                                        }
                                        e.currentTarget.value = ""
                                      }}
                                    />

                                    {uploadingResume ? (
                                      <div className="flex items-center gap-2 text-[#2563EB] font-medium min-w-0">
                                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                                        <span className="truncate">Uploading document to Cloudinary secure vault...</span>
                                      </div>
                                    ) : (
                                      <div className="flex items-center gap-2 text-[#64748B] min-w-0">
                                        <FileText className="w-4 h-4 text-[#94A3B8] shrink-0" />
                                        <span className="truncate">Choose resume (PDF, DOC, DOCX - max 10MB)</span>
                                      </div>
                                    )}

                                    <span className="shrink-0 px-3 py-1 bg-white border border-[#CBD5E1] text-[#0F172A] font-semibold text-[11px] rounded-lg shadow-2xs hover:bg-[#F8FAFC] transition-colors">
                                      Browse File
                                    </span>
                                  </label>
              )}

                                      {uploadError && (
                                        <p className="text-xs text-red-600 flex items-center gap-1 pt-1">
                                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                          <span>{uploadError}</span>
                                        </p>
                                      )}
                                    </div>
                                  )}
                                </div>

                                {/* SECTION 4: ONLINE PROFILES & REPOSITORIES */}
                                <div className="space-y-4 pb-6 border-b border-[#E2E6EB]">
                                  <label className="text-xs font-mono font-bold uppercase text-[#0F172A] tracking-wider block">
                                    4. Public Profiles &amp; Work Links
                                  </label>

                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <div className="space-y-1.5">
                                      <span className="text-xs text-[#475569]">GitHub Profile</span>
                                      <input
                                        type="url"
                                        placeholder="https://github.com/..."
                                        value={githubUrl}
                                        onChange={(e) => setGithubUrl(e.target.value)}
                                        className="w-full px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20 shadow-2xs"
                                      />
                                    </div>

                                    <div className="space-y-1.5">
                                      <span className="text-xs text-[#475569]">LinkedIn Profile</span>
                                      <input
                                        type="url"
                                        placeholder="https://linkedin.com/in/..."
                                        value={linkedinUrl}
                                        onChange={(e) => setLinkedinUrl(e.target.value)}
                                        className="w-full px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20 shadow-2xs"
                                      />
                                    </div>

                                    <div className="space-y-1.5">
                                      <span className="text-xs text-[#475569]">Portfolio / Live Projects</span>
                                      <input
                                        type="url"
                                        placeholder="https://yourportfolio.dev"
                                        value={portfolioUrl}
                                        onChange={(e) => setPortfolioUrl(e.target.value)}
                                        className="w-full px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20 shadow-2xs"
                                      />
                                    </div>
                                  </div>
                                </div>

                                {/* SECTION 5: MOTIVATION & PROBLEM SOLVING */}
                                <div className="space-y-2 pb-6 border-b border-[#E2E6EB]">
                                  <label className="text-xs font-mono font-bold uppercase text-[#0F172A] tracking-wider block">
                                    5. Problem Solving &amp; Motivation (Brief Note)
                                  </label>
                                  <textarea
                                    rows={3}
                                    placeholder="Tell us briefly about an interesting bug, architecture challenge, or project you built that you are proud of."
                                    value={coverLetter}
                                    onChange={(e) => setCoverLetter(e.target.value)}
                                    className="w-full p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#5227FF]/20 leading-relaxed shadow-2xs"
                                  />
                                </div>

                                {/* SECTION 6: DECLARATION */}
                                <label className="flex items-start gap-3 cursor-pointer select-none">
                                  <input
                                    type="checkbox"
                                    checked={agreedPolicy}
                                    onChange={(e) => setAgreedPolicy(e.target.checked)}
                                    className="w-4 h-4 text-[#5227FF] rounded border-gray-300 mt-0.5 focus:ring-[#5227FF] cursor-pointer"
                                  />
                                  <span className="text-xs text-[#475569] leading-relaxed">
                                    I confirm that my submitted information is accurate and authentic. I acknowledge that Wolvexis Technologies evaluates applicants based on genuine engineering capability, code cleanliness, and problem-solving aptitude.
                                  </span>
                                </label>

                                {/* SUBMIT BUTTON (ELLIPSE PILL-ROUNDED) */}
                                <div className="pt-2">
                                  <button
                                    type="submit"
                                    disabled={loading || uploadingResume}
                                    className="w-full py-3.5 px-8 bg-[#0B1F44] hover:bg-[#132D5E] disabled:bg-[#94A3B8] text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                                  >
                                    {loading ? (
                                      <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Submitting Application...</span>
                                      </>
                                    ) : (
                                      <>
                                        <span>Submit Candidate Application</span>
                                        <Send className="w-3.5 h-3.5 text-[#D4AF6A]" />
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
                              <div className="py-12 lg:py-20 bg-[#F8FAFC] min-h-screen">
                                <div className="max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                                  <Suspense fallback={<div className="p-12 text-center text-sm font-mono text-slate-500">Loading Application Desk...</div>}>
                                    <ApplyForm />
                                  </Suspense>
                                </div>
                              </div>
                              )
}
