"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import {
  Pencil,
  Mail,
  Send,
  Star,
  Paperclip,
  AlertCircle,
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  X,
  Minimize2,
  Maximize2,
  Trash2,
  ArrowLeft,
  Info,
  Loader2,
  CheckCircle2,
  FileText,
  Inbox,
  Reply,
  Award,
  Sparkles,
  ExternalLink,
} from "lucide-react"

interface SenderOption {
  key: string
  label: string
  value: string
}

interface AttachmentMeta {
  filename: string
  size: number
  contentType?: string
}

interface MailLogItem {
  _id: string
  resendId?: string
  from: string
  to: string[]
  cc?: string[]
  bcc?: string[]
  replyTo?: string
  subject: string
  bodyPreview: string
  attachments: AttachmentMeta[]
  status: "sent" | "failed"
  lastEvent?: string
  source?: string
  error?: string
  sentBy?: string
  createdAt: string
}

interface MailStats {
  total: number
  sent: number
  failed: number
  withAttachments: number
}

interface ResendLiveInfo {
  id: string
  last_event?: string
  from?: string
  to?: string[]
  subject?: string
  created_at?: string
}

type FolderFilter = "all" | "sent" | "starred" | "attachments" | "failed"

const DEFAULT_SENDERS: SenderOption[] = [
  { key: "from", label: "General", value: "Wolvexis Technologies <hello@wolvexistechnologies.cloud>" },
  { key: "hr", label: "HR", value: "Wolvexis HR Team <hr@wolvexistechnologies.cloud>" },
  { key: "cfo", label: "CFO", value: "Wolvexis CFO Office <cfo@wolvexistechnologies.cloud>" },
  { key: "internships", label: "Internships", value: "Wolvexis Internship Team <internships@wolvexistechnologies.cloud>" },
  { key: "careers", label: "Careers", value: "Wolvexis Careers Team <careers@wolvexistechnologies.cloud>" },
  { key: "support", label: "Support", value: "Wolvexis Support Team <support@wolvexistechnologies.cloud>" },
  { key: "billing", label: "Billing", value: "Wolvexis Billing Team <billing@wolvexistechnologies.cloud>" },
  { key: "privacy", label: "Privacy Desk", value: "privacy@wolvexistechnologies.cloud" },
  { key: "noReply", label: "No-Reply", value: "Wolvexis Technologies <noreply@wolvexistechnologies.cloud>" },
]

function extractEmail(raw: string): string {
  const match = raw.match(/<([^>]+)>/)
  return match ? match[1] : raw
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function formatGmailDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ""
  const now = new Date()
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()

  if (isToday) {
    return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
  }
  return date.toLocaleDateString([], { month: "short", day: "numeric" })
}

function getFileBadge(filename: string): { label: string; color: string } {
  const ext = filename.split(".").pop()?.toLowerCase() || ""
  if (ext === "pdf") return { label: "PDF", color: "bg-[#EA4335] text-white" }
  if (["doc", "docx", "txt", "rtf"].includes(ext)) return { label: "W", color: "bg-[#1A73E8] text-white" }
  if (["xls", "xlsx", "csv"].includes(ext)) return { label: "X", color: "bg-[#188038] text-white" }
  if (["png", "jpg", "jpeg", "webp", "svg"].includes(ext)) return { label: "IMG", color: "bg-[#9334E6] text-white" }
  if (["zip", "rar", "7z"].includes(ext)) return { label: "ZIP", color: "bg-[#F29900] text-white" }
  return { label: "FILE", color: "bg-[#5F6368] text-white" }
}

function getEventBadgeStyle(event?: string, status?: string): string {
  const ev = (event || status || "sent").toLowerCase()
  if (ev === "delivered" || ev === "opened" || ev === "clicked") {
    return "bg-emerald-50 text-emerald-700 border-emerald-200"
  }
  if (ev === "bounced" || ev === "failed" || ev === "complained") {
    return "bg-red-50 text-red-700 border-red-200"
  }
  return "bg-blue-50 text-blue-700 border-blue-200"
}

export default function AdminMailPage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const fromDropdownRef = useRef<HTMLDivElement | null>(null)

  const [senders, setSenders] = useState<SenderOption[]>(DEFAULT_SENDERS)
  const [resendConfigured, setResendConfigured] = useState(true)
  const [stats, setStats] = useState<MailStats>({ total: 0, sent: 0, failed: 0, withAttachments: 0 })
  const [mailLogs, setMailLogs] = useState<MailLogItem[]>([])
  const [loadingLogs, setLoadingLogs] = useState(true)

  // Gmail Workspace State
  const [activeFolder, setActiveFolder] = useState<FolderFilter>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [starredIds, setStarredIds] = useState<string[]>([])
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const pageSize = 20

  // Reader View & Live Status State
  const [openMail, setOpenMail] = useState<MailLogItem | null>(null)
  const [liveInfo, setLiveInfo] = useState<ResendLiveInfo | null>(null)
  const [liveError, setLiveError] = useState<string | null>(null)
  const [checkingInfo, setCheckingInfo] = useState(false)

  // Floating Gmail Compose Window State
  const [composeOpen, setComposeOpen] = useState(false)
  const [composeMinimized, setComposeMinimized] = useState(false)
  const [composeExpanded, setComposeExpanded] = useState(false)
  const [from, setFrom] = useState("from")
  const [fromOpen, setFromOpen] = useState(false)
  const [to, setTo] = useState("")
  const [cc, setCc] = useState("")
  const [bcc, setBcc] = useState("")
  const [replyTo, setReplyTo] = useState("")
  const [showCc, setShowCc] = useState(false)
  const [showBcc, setShowBcc] = useState(false)
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [files, setFiles] = useState<File[]>([])
  const [sending, setSending] = useState(false)

  // Dynamic Certificate Generator & Attach Popup State
  const [certBuilderOpen, setCertBuilderOpen] = useState(false)
  const [certCandidateName, setCertCandidateName] = useState("")
  const [certTrackTitle, setCertTrackTitle] = useState("Full-Stack Developer Internship")
  const [certPeriod, setCertPeriod] = useState("02 September 2026 to 02 October 2026")
  const [certIssueDate, setCertIssueDate] = useState("")
  const [certCredentialId, setCertCredentialId] = useState("")
  const [certRegisterInDb, setCertRegisterInDb] = useState(true)
  const [certPrefillEmail, setCertPrefillEmail] = useState(true)
  const [generatingCert, setGeneratingCert] = useState(false)

  // Bottom-left Gmail Toast Notification
  const [toast, setToast] = useState<{
    type: "success" | "error"
    text: string
    resendId?: string
  } | null>(null)

  const fetchMailLogs = async () => {
    setLoadingLogs(true)
    try {
      const res = await fetch("/api/admin/mail")
      if (res.status === 401) {
        router.push("/admin/login")
        return
      }
      const data = await res.json()
      if (data.success) {
        setMailLogs(data.mailLogs || [])
        setStats(data.stats || { total: 0, sent: 0, failed: 0, withAttachments: 0 })
        if (Array.isArray(data.senders) && data.senders.length > 0) {
          setSenders(data.senders)
        }
        setResendConfigured(Boolean(data.resendConfigured))
      }
    } catch (err) {
      console.error("Failed to fetch mail logs:", err)
    } finally {
      setLoadingLogs(false)
    }
  }

  useEffect(() => {
    fetchMailLogs()
  }, [])

  useEffect(() => {
    if (!fromOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (fromDropdownRef.current && !fromDropdownRef.current.contains(event.target as Node)) {
        setFromOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFromOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [fromOpen])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 6000)
    return () => clearTimeout(timer)
  }, [toast])

  const selectedSender = senders.find((s) => s.key === from) || senders[0] || DEFAULT_SENDERS[0]

  const filteredLogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return mailLogs.filter((item) => {
      if (activeFolder === "sent" && item.status !== "sent") return false
      if (activeFolder === "failed" && item.status !== "failed") return false
      if (activeFolder === "starred" && !starredIds.includes(item._id)) return false
      if (activeFolder === "attachments" && item.attachments.length === 0) return false

      if (!q) return true
      const haystack = [
        item.subject,
        item.bodyPreview,
        item.from,
        ...item.to,
        item.resendId || "",
      ]
        .join(" ")
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [mailLogs, activeFolder, searchQuery, starredIds])

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const paginatedLogs = filteredLogs.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const toggleStar = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation()
    setStarredIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const toggleSelect = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation()
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const allOnPageSelected =
    paginatedLogs.length > 0 && paginatedLogs.every((item) => selectedIds.includes(item._id))

  const toggleSelectAll = () => {
    if (allOnPageSelected) {
      setSelectedIds((prev) => prev.filter((id) => !paginatedLogs.some((item) => item._id === id)))
    } else {
      const pageIds = paginatedLogs.map((item) => item._id)
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])))
    }
  }

  const handleOpenMail = async (item: MailLogItem) => {
    setOpenMail(item)
    setLiveInfo(null)
    setLiveError(null)
    setCheckingInfo(true)

    try {
      const lookupId = item.resendId || item._id
      const res = await fetch(`/api/admin/mail?id=${encodeURIComponent(lookupId)}`)
      const data = await res.json()
      if (res.ok && data.success) {
        if (data.mail) setOpenMail({ ...item, ...data.mail })
        if (data.resendInfo) setLiveInfo(data.resendInfo)
        if (data.resendError) setLiveError(data.resendError)
      } else {
        setLiveError(data.error || "Unable to fetch mail delivery details.")
      }
    } catch (err: unknown) {
      setLiveError(err instanceof Error ? err.message : "Lookup failed")
    } finally {
      setCheckingInfo(false)
    }
  }

  const openComposeNew = (prefill?: { to?: string; subject?: string }) => {
    if (prefill?.to !== undefined) setTo(prefill.to)
    if (prefill?.subject !== undefined) setSubject(prefill.subject)
    setComposeOpen(true)
    setComposeMinimized(false)
  }

  const discardDraft = () => {
    setTo("")
    setCc("")
    setBcc("")
    setReplyTo("")
    setShowCc(false)
    setShowBcc(false)
    setSubject("")
    setMessage("")
    setFiles([])
    setComposeOpen(false)
    setComposeExpanded(false)
    setComposeMinimized(false)
  }

  const handleFileAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return
    const selected = Array.from(e.target.files)
    setFiles((prev) => [...prev, ...selected])
    e.target.value = ""
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const openCertBuilder = () => {
    const todayStr = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
    const randomCode = Math.random().toString(36).substring(2, 6).toUpperCase()
    setCertIssueDate((prev) => prev || todayStr)
    setCertCredentialId((prev) => prev || `WVX-2026-INT-${randomCode}`)
    setCertBuilderOpen(true)
  }

  const handleGenerateAndAttachCert = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!certCandidateName.trim() || !certTrackTitle.trim()) return

    setGeneratingCert(true)
    try {
      const firstRecipient = to
        .split(",")
        .map((x) => x.trim())
        .find(Boolean)

      const res = await fetch("/api/admin/certificate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          certificateId: certCredentialId.trim(),
          candidateName: certCandidateName.trim(),
          trackTitle: certTrackTitle.trim(),
          internshipPeriod: certPeriod.trim(),
          issueDate: certIssueDate.trim(),
          registerInDb: certRegisterInDb,
          candidateEmail: firstRecipient || "",
        }),
      })

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}))
        throw new Error(errJson.error || "Failed to generate certificate PDF")
      }

      const blob = await res.blob()
      const sanitizedName = certCandidateName.trim().replace(/[^a-zA-Z0-9]/g, "_")
      const filename = `Wolvexis_Certificate_${sanitizedName}.pdf`
      const certFile = new File([blob], filename, { type: "application/pdf" })

      setFiles((prev) => [...prev, certFile])

      if (certPrefillEmail) {
        if (!subject.trim()) {
          setSubject(
            `Official Certificate of Completion: ${certTrackTitle.trim()} [ID: ${certCredentialId.trim()}] — Wolvexis Technologies`
          )
        }
        if (!message.trim()) {
          setMessage(
            `Dear ${certCandidateName.trim()},\n\nCongratulations on successfully completing your ${certTrackTitle.trim()} (${certPeriod.trim()}) with Wolvexis Technologies!\n\nPlease find your official Internship Completion Certificate attached to this email.\n\nCredential ID: ${certCredentialId.trim()}\nDate of Issue: ${certIssueDate.trim()}\nOnline Verification: https://wolvexistechnologies.cloud/verify-certificate?id=${encodeURIComponent(certCredentialId.trim())}\n\nWe wish you continued success in your engineering journey!\n\nBest Regards,\nInternship & Engineering Coordination Team\nWolvexis Technologies`
          )
        }
      }

      setCertBuilderOpen(false)
      setToast({
        type: "success",
        text: `Generated & attached ${filename}`,
      })
    } catch (err: any) {
      setToast({
        type: "error",
        text: err?.message || "Could not generate certificate PDF.",
      })
    } finally {
      setGeneratingCert(false)
    }
  }

  const totalAttachmentSize = files.reduce((sum, f) => sum + f.size, 0)

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)

    try {
      const formData = new FormData()
      formData.append("from", from)
      formData.append("to", to)
      if (cc.trim()) formData.append("cc", cc)
      if (bcc.trim()) formData.append("bcc", bcc)
      if (replyTo.trim()) formData.append("replyTo", replyTo)
      formData.append("subject", subject)
      formData.append("message", message)
      files.forEach((file) => {
        formData.append("attachments", file)
      })

      const res = await fetch("/api/admin/mail", {
        method: "POST",
        body: formData,
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setToast({
          type: "success",
          text: "Message sent",
          resendId: data.resendId,
        })
        discardDraft()
        await fetchMailLogs()
      } else {
        setToast({
          type: "error",
          text: data.error || "Failed to send message.",
        })
        await fetchMailLogs()
      }
    } catch (err: unknown) {
      setToast({
        type: "error",
        text: err instanceof Error ? err.message : "Network error while sending mail.",
      })
    } finally {
      setSending(false)
    }
  }

  const folderItems: { id: FolderFilter; label: string; icon: any; count: number }[] = [
    { id: "all", label: "All Mail", icon: Inbox, count: stats.total },
    { id: "sent", label: "Sent", icon: Send, count: stats.sent },
    { id: "starred", label: "Starred", icon: Star, count: starredIds.length },
    { id: "attachments", label: "Attachments", icon: Paperclip, count: stats.withAttachments },
    { id: "failed", label: "Failed", icon: AlertCircle, count: stats.failed },
  ]

  const startIndex = filteredLogs.length === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const endIndex = Math.min(currentPage * pageSize, filteredLogs.length)

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F8FC] text-[#1F1F1F]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 py-4 flex flex-col md:flex-row gap-4">
        {/* Left Gmail Sidebar */}
        <aside className="w-full md:w-56 shrink-0 space-y-4">
          {/* Exact Gmail Compose Button */}
          <div>
            <button
              type="button"
              onClick={() => openComposeNew()}
              className="inline-flex items-center gap-3.5 px-6 py-4 bg-[#C2E7FF] hover:bg-[#b5dffb] hover:shadow-[0_4px_12px_rgba(0,29,53,0.16)] text-[#001D35] rounded-2xl text-sm font-medium transition-all cursor-pointer select-none"
            >
              <Pencil className="w-4 h-4 stroke-[2.2]" />
              <span>Compose</span>
            </button>
          </div>

          {/* Folder Navigation */}
          <nav className="flex md:flex-col gap-1 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {folderItems.map((folder) => {
              const Icon = folder.icon
              const active = activeFolder === folder.id
              return (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() => {
                    setActiveFolder(folder.id)
                    setOpenMail(null)
                    setPage(1)
                  }}
                  className={`flex items-center justify-between gap-3 px-4 py-2 rounded-full md:rounded-r-full md:rounded-l-full text-xs sm:text-[13px] transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? "bg-[#D3E3FD] text-[#041E49] font-semibold"
                      : "text-[#444746] hover:bg-[#EAEFF7] font-medium"
                  }`}
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${active ? "text-[#041E49]" : "text-[#5F6368]"}`} />
                    <span>{folder.label}</span>
                  </span>
                  {folder.count > 0 && (
                    <span className={`text-[11px] font-mono ${active ? "text-[#041E49]" : "text-[#5F6368]"}`}>
                      {folder.count}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>

          {/* Resend Status Box */}
          <div className="hidden md:block pt-2 px-3">
            <div className="p-3 rounded-xl bg-white/80 border border-[#E2E8F0] space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#444746]">API Status</span>
                <span
                  className={`inline-flex items-center gap-1 font-mono font-semibold ${
                    resendConfigured ? "text-emerald-700" : "text-amber-700"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      resendConfigured ? "bg-emerald-500" : "bg-amber-500"
                    }`}
                  />
                  {resendConfigured ? "Resend Live" : "Key Missing"}
                </span>
              </div>
              <p className="text-[10.5px] font-mono text-[#5F6368] truncate">/api/admin/mail</p>
            </div>
          </div>
        </aside>

        {/* Main Gmail Content Column */}
        <div className="flex-1 min-w-0 space-y-3">
          {/* Top Gmail Search Bar */}
          <div className="flex items-center gap-3">
            <div className="flex-1 max-w-2xl flex items-center gap-3 px-4 py-2.5 bg-[#EAF1FB] focus-within:bg-white focus-within:shadow-md border border-transparent focus-within:border-[#E2E8F0] rounded-full transition-all">
              <Search className="w-4 h-4 text-[#444746] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setPage(1)
                }}
                placeholder="Search mail by recipient, subject, or Resend ID"
                className="w-full bg-transparent text-sm text-[#1F1F1F] placeholder:text-[#5F6368] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-[#5F6368] hover:text-[#1F1F1F] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Mail List / Detail White Container */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xs overflow-hidden min-h-[560px] flex flex-col">
            {openMail ? (
              /* ================= GMAIL MESSAGE READER VIEW ================= */
              <div className="flex flex-col flex-1">
                {/* Reader Action Toolbar */}
                <div className="px-4 py-2.5 border-b border-[#F1F3F4] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setOpenMail(null)}
                      className="p-2 rounded-full hover:bg-[#F1F3F4] text-[#444746] transition-colors cursor-pointer"
                      title="Back to list"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => toggleStar(openMail._id, e)}
                      className="p-2 rounded-full hover:bg-[#F1F3F4] text-[#444746] transition-colors cursor-pointer"
                      title="Star message"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          starredIds.includes(openMail._id)
                            ? "fill-amber-400 text-amber-400"
                            : "text-[#5F6368]"
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenMail(openMail)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-[#F1F3F4] text-xs font-medium text-[#444746] transition-colors cursor-pointer"
                      title="Refresh live delivery status"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${checkingInfo ? "animate-spin" : ""}`} />
                      <span>Check Delivery Info</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openComposeNew({
                        to: openMail.to.join(", "),
                        subject: openMail.subject.startsWith("Re:")
                          ? openMail.subject
                          : `Re: ${openMail.subject}`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#DADCE0] hover:bg-[#F8FAFC] text-xs font-medium text-[#3C4043] cursor-pointer"
                  >
                    <Reply className="w-3.5 h-3.5" />
                    <span>Follow Up</span>
                  </button>
                </div>

                {/* Reader Content */}
                <div className="p-5 sm:p-8 space-y-6 flex-1">
                  {/* Subject & Status Pill */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pl-0 sm:pl-13">
                    <h2 className="text-xl sm:text-2xl font-normal text-[#1F1F1F]">
                      {openMail.subject || "(no subject)"}
                    </h2>
                    <span
                      className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-semibold uppercase ${getEventBadgeStyle(
                        liveInfo?.last_event || openMail.lastEvent,
                        openMail.status
                      )}`}
                    >
                      {liveInfo?.last_event || openMail.lastEvent || openMail.status}
                    </span>
                  </div>

                  {/* Sender / Recipient Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-[#0B57D0] text-white flex items-center justify-center font-semibold text-sm shrink-0">
                        {(openMail.from[0] || "W").toUpperCase()}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="text-sm font-semibold text-[#1F1F1F]">
                            {openMail.from.split("<")[0]?.trim() || "Wolvexis Mail"}
                          </span>
                          <span className="text-xs text-[#5F6368] font-mono">
                            &lt;{extractEmail(openMail.from)}&gt;
                          </span>
                        </div>
                        <div className="text-xs text-[#5F6368]">
                          to <span className="text-[#1F1F1F]">{openMail.to.join(", ") || "—"}</span>
                          {openMail.cc && openMail.cc.length > 0 && (
                            <span> &bull; cc: {openMail.cc.join(", ")}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <span className="text-xs text-[#5F6368] shrink-0">
                      {new Date(openMail.createdAt).toLocaleString()}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="pl-0 sm:pl-13 text-sm text-[#1F1F1F] leading-relaxed whitespace-pre-wrap">
                    {openMail.bodyPreview}
                  </div>

                  {/* Attachments */}
                  {openMail.attachments.length > 0 && (
                    <div className="pl-0 sm:pl-13 pt-4 border-t border-[#F1F3F4] space-y-2.5">
                      <p className="text-xs font-medium text-[#5F6368]">
                        {openMail.attachments.length} Attachment{openMail.attachments.length > 1 ? "s" : ""}
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        {openMail.attachments.map((att, idx) => {
                          const badge = getFileBadge(att.filename)
                          return (
                            <div
                              key={idx}
                              className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-[#DADCE0] bg-[#F8FAFC] text-xs"
                            >
                              <span
                                className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${badge.color}`}
                              >
                                {badge.label}
                              </span>
                              <div>
                                <p className="font-medium text-[#1F1F1F]">{att.filename}</p>
                                <p className="text-[10.5px] font-mono text-[#5F6368]">
                                  {formatBytes(att.size)}
                                </p>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Live Mail Send Info Box */}
                  <div className="sm:ml-13 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F1F1F]">
                        <Info className="w-3.5 h-3.5 text-[#0B57D0]" />
                        <span>API Delivery Info</span>
                      </span>
                      {checkingInfo && (
                        <span className="inline-flex items-center gap-1 text-[#5F6368]">
                          <Loader2 className="w-3 h-3 animate-spin" /> Checking Resend...
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono text-[#444746]">
                      <div>
                        <span className="text-[#5F6368]">Resend ID: </span>
                        {openMail.resendId || "N/A"}
                      </div>
                      <div>
                        <span className="text-[#5F6368]">Event: </span>
                        <strong className="uppercase">
                          {liveInfo?.last_event || openMail.lastEvent || openMail.status}
                        </strong>
                      </div>
                      {openMail.sentBy && (
                        <div>
                          <span className="text-[#5F6368]">Sent By: </span>
                          {openMail.sentBy}
                        </div>
                      )}
                      {liveInfo?.created_at && (
                        <div>
                          <span className="text-[#5F6368]">Resend Timestamp: </span>
                          {new Date(liveInfo.created_at).toLocaleString()}
                        </div>
                      )}
                    </div>

                    {openMail.error && (
                      <div className="p-2 rounded bg-red-50 border border-red-200 text-red-700 font-mono text-[11px]">
                        Dispatch Error: {openMail.error}
                      </div>
                    )}
                    {liveError && !openMail.error && (
                      <p className="text-[11px] font-mono text-[#5F6368]">Note: {liveError}</p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* ================= GMAIL MAIL LIST VIEW ================= */
              <div className="flex flex-col flex-1">
                {/* Action Toolbar (exact top controls from Image 2) */}
                <div className="px-4 py-2.5 border-b border-[#F1F3F4] flex items-center justify-between gap-2 text-[#444746]">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={toggleSelectAll}
                      className="p-1.5 rounded hover:bg-[#F1F3F4] cursor-pointer flex items-center"
                      title="Select all"
                    >
                      <input
                        type="checkbox"
                        checked={allOnPageSelected}
                        onChange={() => {}}
                        className="w-4 h-4 rounded border-[#747775] accent-[#0B57D0] cursor-pointer pointer-events-none"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={fetchMailLogs}
                      disabled={loadingLogs}
                      className="p-2 rounded-full hover:bg-[#F1F3F4] transition-colors cursor-pointer"
                      title="Refresh"
                    >
                      <RefreshCw className={`w-4 h-4 ${loadingLogs ? "animate-spin" : ""}`} />
                    </button>

                    {selectedIds.length > 0 && (
                      <span className="text-xs font-medium text-[#0B57D0] bg-[#E8F0FE] px-2.5 py-1 rounded-full">
                        {selectedIds.length} selected
                      </span>
                    )}
                  </div>

                  {/* Pagination Indicator (1–33 of 33 < >) */}
                  <div className="flex items-center gap-2 text-xs text-[#5F6368]">
                    <span>
                      {startIndex}–{endIndex} of {filteredLogs.length}
                    </span>
                    <button
                      type="button"
                      disabled={currentPage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="p-1.5 rounded-full hover:bg-[#F1F3F4] disabled:opacity-35 cursor-pointer"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={currentPage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="p-1.5 rounded-full hover:bg-[#F1F3F4] disabled:opacity-35 cursor-pointer"
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Message Rows */}
                {loadingLogs && mailLogs.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center py-20 text-xs text-[#5F6368] gap-2">
                    <Loader2 className="w-5 h-5 animate-spin text-[#0B57D0]" />
                    <span>Loading mail activity...</span>
                  </div>
                ) : paginatedLogs.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center py-20 px-4 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-[#EAF1FB] text-[#0B57D0] flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-[#1F1F1F]">No emails in this view</p>
                      <p className="text-xs text-[#5F6368]">
                        Click the Compose button to send a new email with optional attachments.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-[#F1F3F4]">
                    {paginatedLogs.map((item) => {
                      const isChecked = selectedIds.includes(item._id)
                      const isStarred = starredIds.includes(item._id)
                      const recipientText = item.to.length > 0 ? item.to.join(", ") : item.from
                      const visibleAttachments = item.attachments.slice(0, 3)
                      const extraAttachments = item.attachments.length - visibleAttachments.length

                      return (
                        <div
                          key={item._id}
                          onClick={() => handleOpenMail(item)}
                          className={`group px-3 sm:px-4 py-2.5 flex items-start gap-2.5 sm:gap-3.5 transition-shadow cursor-pointer relative ${
                            isChecked
                              ? "bg-[#C2DBFF]/45"
                              : "bg-white hover:bg-[#F5F8FD] hover:shadow-[inset_1px_0_0_#dadce0,inset_-1px_0_0_#dadce0,0_1px_2px_0_rgba(60,64,67,.18)] hover:z-10"
                          }`}
                        >
                          {/* Checkbox & Star */}
                          <div className="flex items-center gap-2 pt-0.5 shrink-0">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onClick={(e) => toggleSelect(item._id, e)}
                              onChange={() => {}}
                              className="w-4 h-4 rounded border-[#747775] accent-[#0B57D0] cursor-pointer"
                            />
                            <button
                              type="button"
                              onClick={(e) => toggleStar(item._id, e)}
                              className="p-0.5 text-[#9AA0A6] hover:text-amber-500 cursor-pointer"
                              aria-label="Toggle star"
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  isStarred ? "fill-amber-400 text-amber-400" : ""
                                }`}
                              />
                            </button>
                          </div>

                          {/* Recipient / Sender Column */}
                          <div className="w-28 sm:w-48 shrink-0 pt-0.5">
                            <span className="text-[13px] font-medium text-[#1F1F1F] block truncate">
                              To: {recipientText}
                            </span>
                          </div>

                          {/* Subject + Snippet + Attachment Pills */}
                          <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
                            <div className="flex items-center gap-2 min-w-0">
                              <p className="text-[13px] truncate">
                                <span className="font-semibold text-[#1F1F1F]">
                                  {item.subject || "(no subject)"}
                                </span>
                                {item.bodyPreview && (
                                  <span className="text-[#5F6368] font-normal">
                                    {" "}
                                    - {item.bodyPreview}
                                  </span>
                                )}
                              </p>
                            </div>

                            {item.attachments.length > 0 && (
                              <div className="flex flex-wrap items-center gap-1.5">
                                {visibleAttachments.map((att, i) => {
                                  const badge = getFileBadge(att.filename)
                                  return (
                                    <span
                                      key={i}
                                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#DADCE0] bg-white text-[11px] text-[#3C4043] max-w-[165px]"
                                    >
                                      <span
                                        className={`px-1 py-0.2 rounded-[3px] text-[8.5px] font-bold leading-tight shrink-0 ${badge.color}`}
                                      >
                                        {badge.label}
                                      </span>
                                      <span className="truncate">{att.filename}</span>
                                    </span>
                                  )
                                })}
                                {extraAttachments > 0 && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full border border-[#DADCE0] bg-white text-[11px] font-medium text-[#5F6368]">
                                    +{extraAttachments}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>

                          {/* Right Side: Status + Date (or Hover Actions) */}
                          <div className="shrink-0 flex items-center gap-2 pt-0.5">
                            <span
                              className={`hidden sm:inline-block px-2 py-0.5 rounded-full border text-[10px] font-mono uppercase font-semibold ${getEventBadgeStyle(
                                item.lastEvent,
                                item.status
                              )}`}
                            >
                              {item.lastEvent || item.status}
                            </span>

                            <div className="hidden group-hover:flex items-center gap-1 text-[#444746]">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleOpenMail(item)
                                }}
                                className="p-1.5 rounded-full hover:bg-[#E2E8F0]/70 cursor-pointer"
                                title="Inspect mail send info"
                              >
                                <Info className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  openComposeNew({
                                    to: item.to.join(", "),
                                    subject: `Re: ${item.subject}`,
                                  })
                                }}
                                className="p-1.5 rounded-full hover:bg-[#E2E8F0]/70 cursor-pointer"
                                title="Send follow-up"
                              >
                                <Reply className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <span className="group-hover:hidden text-xs font-medium text-[#5F6368] whitespace-nowrap">
                              {formatGmailDate(item.createdAt)}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= FLOATING GMAIL COMPOSE POPUP ================= */}
      {composeOpen && (
        <div
          className={`fixed z-50 bg-white border border-[#CBD5E1] shadow-[0_8px_32px_rgba(0,0,0,0.22)] flex flex-col transition-all duration-150 ${
            composeExpanded
              ? "inset-4 sm:inset-10 rounded-2xl"
              : "bottom-0 right-2 sm:right-8 w-[calc(100vw-1rem)] sm:w-[540px] rounded-t-2xl"
          }`}
        >
          {/* Compose Window Title Bar */}
          <div
            onClick={() => composeMinimized && setComposeMinimized(false)}
            className="flex items-center justify-between px-4 py-2.5 bg-[#F2F6FC] rounded-t-2xl border-b border-[#E2E8F0] cursor-pointer select-none"
          >
            <span className="text-xs font-semibold text-[#041E49]">
              New Message {subject ? `— ${subject}` : ""}
            </span>

            <div className="flex items-center gap-1 text-[#444746]">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setComposeMinimized(!composeMinimized)
                  if (composeExpanded) setComposeExpanded(false)
                }}
                className="p-1 rounded hover:bg-[#E1E7F0] cursor-pointer"
                title={composeMinimized ? "Restore" : "Minimize"}
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setComposeExpanded(!composeExpanded)
                  setComposeMinimized(false)
                }}
                className="p-1 rounded hover:bg-[#E1E7F0] cursor-pointer hidden sm:inline-flex"
                title={composeExpanded ? "Exit full screen" : "Full screen"}
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setComposeOpen(false)
                }}
                className="p-1 rounded hover:bg-[#E1E7F0] cursor-pointer"
                title="Close"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {!composeMinimized && (
            <form onSubmit={handleSend} className="flex flex-col flex-1 min-h-0">
              <div className="px-4 divide-y divide-[#F1F3F4]">
                {/* From Mail Custom Dropdown Row */}
                <div className="py-2 flex items-center gap-2 relative" ref={fromDropdownRef}>
                  <span className="text-xs text-[#5F6368] w-12 shrink-0">From</span>
                  <button
                    type="button"
                    onClick={() => setFromOpen((prev) => !prev)}
                    className="flex-1 flex items-center justify-between gap-2 py-1 px-2 rounded-lg hover:bg-[#F6F8FC] text-left transition-colors cursor-pointer"
                    aria-haspopup="listbox"
                    aria-expanded={fromOpen}
                  >
                    <div className="min-w-0 flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#EAF1FB] text-[#0B57D0] text-[10.5px] font-semibold shrink-0">
                        {selectedSender.label}
                      </span>
                      <span className="text-xs font-mono text-[#1F1F1F] truncate">
                        {extractEmail(selectedSender.value)}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#5F6368] shrink-0 transition-transform ${
                        fromOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {fromOpen && (
                    <div
                      role="listbox"
                      className="absolute left-12 right-0 top-full mt-1 bg-white border border-[#E2E8F0] rounded-xl shadow-xl py-1.5 z-50 max-h-60 overflow-y-auto"
                    >
                      {senders.map((s) => {
                        const isSelected = s.key === from
                        return (
                          <button
                            key={s.key}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setFrom(s.key)
                              setFromOpen(false)
                            }}
                            className={`w-full px-3 py-2 flex items-center justify-between gap-2 text-left cursor-pointer ${
                              isSelected ? "bg-[#EAF1FB] text-[#0B57D0]" : "hover:bg-[#F8FAFC]"
                            }`}
                          >
                            <div className="min-w-0">
                              <span className="text-xs font-semibold block leading-tight">
                                {s.label}
                              </span>
                              <span className="text-[11px] font-mono text-[#5F6368] block truncate">
                                {extractEmail(s.value)}
                              </span>
                            </div>
                            {isSelected && <Check className="w-3.5 h-3.5 text-[#0B57D0] shrink-0" />}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>

                {/* To Row + Cc/Bcc Toggles */}
                <div className="py-2 flex items-center gap-2">
                  <span className="text-xs text-[#5F6368] w-12 shrink-0">To</span>
                  <input
                    type="text"
                    required
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="Recipients (comma separated)"
                    className="flex-1 text-xs text-[#1F1F1F] placeholder:text-[#9AA0A6] focus:outline-none py-1"
                  />
                  <div className="flex items-center gap-2 text-[11px] text-[#5F6368] shrink-0">
                    {!showCc && (
                      <button
                        type="button"
                        onClick={() => setShowCc(true)}
                        className="hover:text-[#1F1F1F] hover:underline cursor-pointer"
                      >
                        Cc
                      </button>
                    )}
                    {!showBcc && (
                      <button
                        type="button"
                        onClick={() => setShowBcc(true)}
                        className="hover:text-[#1F1F1F] hover:underline cursor-pointer"
                      >
                        Bcc
                      </button>
                    )}
                  </div>
                </div>

                {showCc && (
                  <div className="py-2 flex items-center gap-2">
                    <span className="text-xs text-[#5F6368] w-12 shrink-0">Cc</span>
                    <input
                      type="text"
                      value={cc}
                      onChange={(e) => setCc(e.target.value)}
                      placeholder="cc@example.com"
                      className="flex-1 text-xs text-[#1F1F1F] focus:outline-none py-1"
                    />
                  </div>
                )}

                {showBcc && (
                  <div className="py-2 flex items-center gap-2">
                    <span className="text-xs text-[#5F6368] w-12 shrink-0">Bcc</span>
                    <input
                      type="text"
                      value={bcc}
                      onChange={(e) => setBcc(e.target.value)}
                      placeholder="bcc@example.com"
                      className="flex-1 text-xs text-[#1F1F1F] focus:outline-none py-1"
                    />
                  </div>
                )}

                {/* Subject Row */}
                <div className="py-2 flex items-center gap-2">
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Subject"
                    className="w-full text-xs text-[#1F1F1F] placeholder:text-[#9AA0A6] focus:outline-none py-1 font-medium"
                  />
                </div>
              </div>

              {/* Message Textarea */}
              <div className="px-4 py-3 flex-1 flex flex-col">
                <textarea
                  required
                  rows={composeExpanded ? 14 : 9}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your email message..."
                  className="w-full flex-1 text-xs sm:text-[13px] text-[#1F1F1F] placeholder:text-[#9AA0A6] focus:outline-none resize-none leading-relaxed"
                />

                {/* Inline Attachment Preview Chips */}
                {files.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-1.5 border-t border-[#F1F3F4]">
                    {files.map((file, idx) => {
                      const badge = getFileBadge(file.name)
                      return (
                        <div
                          key={`${file.name}-${idx}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0] text-[11px] text-[#1F1F1F]"
                        >
                          <span className={`px-1 rounded text-[8.5px] font-bold ${badge.color}`}>
                            {badge.label}
                          </span>
                          <span className="max-w-[140px] truncate">{file.name}</span>
                          <span className="text-[10px] font-mono text-[#5F6368]">
                            ({formatBytes(file.size)})
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            className="text-[#5F6368] hover:text-red-600 cursor-pointer"
                            aria-label={`Remove ${file.name}`}
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Gmail Bottom Action Footer */}
              <div className="px-4 py-3 border-t border-[#F1F3F4] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 px-6 py-2 bg-[#0B57D0] hover:bg-[#0842A0] disabled:opacity-60 text-white text-xs font-semibold rounded-full shadow-xs transition-colors cursor-pointer"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send</span>
                    )}
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileAdd}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2 rounded-full hover:bg-[#F1F3F4] text-[#444746] transition-colors cursor-pointer"
                    title="Attach files (max 20 MB)"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={openCertBuilder}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EAF1FB] hover:bg-[#D3E3FD] text-[#0B57D0] text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    title="Dynamically create and attach an Internship Certificate PDF"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>Create &amp; Attach Certificate</span>
                  </button>

                  {files.length > 0 && (
                    <span className="text-[10.5px] font-mono text-[#5F6368]">
                      {formatBytes(totalAttachmentSize)}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={discardDraft}
                  className="p-2 rounded-full hover:bg-[#F1F3F4] text-[#444746] hover:text-red-600 transition-colors cursor-pointer"
                  title="Discard draft"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* ================= DYNAMIC CERTIFICATE GENERATOR MODAL ================= */}
      {certBuilderOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCertBuilderOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-2xl border border-[#E2E8F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#EAF1FB] text-[#0B57D0] flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#0B57D0] font-bold block">
                    Dynamic PDF Attachment
                  </span>
                  <h2 className="text-lg font-bold font-heading text-[#0F172A]">
                    Create &amp; Attach Certificate
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCertBuilderOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleGenerateAndAttachCert} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1 sm:col-span-2">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Candidate Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={certCandidateName}
                    onChange={(e) => setCertCandidateName(e.target.value)}
                    placeholder="e.g. Harsh Rajani"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B57D0]"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Internship Role / Track *
                  </label>
                  <input
                    type="text"
                    required
                    value={certTrackTitle}
                    onChange={(e) => setCertTrackTitle(e.target.value)}
                    placeholder="e.g. Full-Stack Developer Internship"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B57D0]"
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
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B57D0]"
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
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B57D0]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono font-semibold uppercase text-[#334155] block text-[11px]">
                    Credential ID *
                  </label>
                  <input
                    type="text"
                    required
                    value={certCredentialId}
                    onChange={(e) => setCertCredentialId(e.target.value)}
                    placeholder="WVX-2026-INT-0101"
                    className="w-full px-3 py-2 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B57D0]"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="flex items-center gap-2 text-[11px] text-[#334155] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={certPrefillEmail}
                    onChange={(e) => setCertPrefillEmail(e.target.checked)}
                    className="rounded border-[#CBD5E1]"
                  />
                  <span>Auto-fill email subject &amp; congratulatory message (when empty)</span>
                </label>

                <label className="flex items-center gap-2 text-[11px] text-[#334155] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={certRegisterInDb}
                    onChange={(e) => setCertRegisterInDb(e.target.checked)}
                    className="rounded border-[#CBD5E1]"
                  />
                  <span>Register Credential ID in verification database (uses &ldquo;To&rdquo; recipient)</span>
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-[#E2E8F0]">
                <a
                  href={`/api/admin/certificate-pdf?certificateId=${encodeURIComponent(certCredentialId)}&name=${encodeURIComponent(certCandidateName || "Candidate Name")}&trackTitle=${encodeURIComponent(certTrackTitle)}&period=${encodeURIComponent(certPeriod)}&issueDate=${encodeURIComponent(certIssueDate)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#0F172A] text-xs font-semibold rounded-xl transition-colors"
                >
                  <span>Preview PDF</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCertBuilderOpen(false)}
                    className="px-3.5 py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={generatingCert}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B57D0] hover:bg-[#0842A0] disabled:opacity-60 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    {generatingCert ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Generate &amp; Attach to Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= GMAIL-STYLE BOTTOM-LEFT TOAST ================= */}
      {toast && (
        <div
          className={`fixed bottom-4 left-4 z-50 px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 text-xs font-medium ${
            toast.type === "success" ? "bg-[#202124] text-white" : "bg-red-700 text-white"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-200 shrink-0" />
          )}
          <div>
            <span>{toast.text}</span>
            {toast.resendId && (
              <span className="ml-2 font-mono text-[11px] text-white/75">({toast.resendId})</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  )
}
