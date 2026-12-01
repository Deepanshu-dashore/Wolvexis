"use client"

import React, { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import {
  Mail,
  Send,
  Paperclip,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  FileText,
  Info,
  ChevronDown,
  Check,
} from "lucide-react"

const DEFAULT_SENDERS: SenderOption[] = [
  { key: "from", label: "General", value: "Wolvexis Technologies <hello@wolvexistechnologies.cloud>" },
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

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export default function AdminMailPage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const fromDropdownRef = useRef<HTMLDivElement | null>(null)

  const [senders, setSenders] = useState<SenderOption[]>(DEFAULT_SENDERS)
  const [fromOpen, setFromOpen] = useState(false)
  const [resendConfigured, setResendConfigured] = useState<boolean>(true)
  const [stats, setStats] = useState<MailStats>({ total: 0, sent: 0, failed: 0, withAttachments: 0 })
  const [mailLogs, setMailLogs] = useState<MailLogItem[]>([])
  const [loadingLogs, setLoadingLogs] = useState(true)

  // Compose Form State
  const [from, setFrom] = useState("from")
  const [to, setTo] = useState("")
  const [cc, setCc] = useState("")
  const [bcc, setBcc] = useState("")
  const [replyTo, setReplyTo] = useState("")
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [files, setFiles] = useState<File[]>([])

  const [sending, setSending] = useState(false)
  const [sendFeedback, setSendFeedback] = useState<{
    type: "success" | "error"
    text: string
    resendId?: string
  } | null>(null)

  // Live Mail Info Inspection State
  const [selectedMail, setSelectedMail] = useState<MailLogItem | null>(null)
  const [liveInfo, setLiveInfo] = useState<ResendLiveInfo | null>(null)
  const [liveError, setLiveError] = useState<string | null>(null)
  const [checkingInfo, setCheckingInfo] = useState(false)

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

  const selectedSender = senders.find((s) => s.key === from) || senders[0] || DEFAULT_SENDERS[0]

  const handleFileAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return
    const selected = Array.from(e.target.files)
    setFiles((prev) => [...prev, ...selected])
    e.target.value = ""
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const totalAttachmentSize = files.reduce((sum, f) => sum + f.size, 0)

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    setSendFeedback(null)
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
        setSendFeedback({
          type: "success",
          text: "Email sent successfully.",
          resendId: data.resendId,
        })
        setTo("")
        setCc("")
        setBcc("")
        setReplyTo("")
        setSubject("")
        setMessage("")
        setFiles([])
        await fetchMailLogs()
      } else {
        setSendFeedback({
          type: "error",
          text: data.error || "Failed to send email.",
        })
        await fetchMailLogs()
      }
    } catch (err: unknown) {
      setSendFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Network error while sending mail.",
      })
    } finally {
      setSending(false)
    }
  }

  const inspectMailInfo = async (item: MailLogItem) => {
    setSelectedMail(item)
    setLiveInfo(null)
    setLiveError(null)
    setCheckingInfo(true)

    try {
      const lookupId = item.resendId || item._id
      const res = await fetch(`/api/admin/mail?id=${encodeURIComponent(lookupId)}`)
      const data = await res.json()
      if (res.ok && data.success) {
        if (data.mail) setSelectedMail(data.mail)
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Bar */}
      <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#5227FF]/10 text-[#5227FF] flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold font-heading text-[#0F172A]">
              Compose Mail
            </h1>
            <p className="text-xs text-[#64748B]">
              Send emails with attachments and inspect delivery information via <code className="font-mono text-[#0B1F44]">/api/admin/mail</code>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span
            className={`px-3 py-1.5 rounded-lg border font-semibold ${
              resendConfigured
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-amber-50 text-amber-700 border-amber-200"
            }`}
          >
            {resendConfigured ? "Resend Active" : "RESEND_API_KEY Missing"}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">
            Sent: <strong className="text-[#0F172A]">{stats.sent}</strong>
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">
            Failed: <strong className="text-red-600">{stats.failed}</strong>
          </span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Simple Compose Form */}
        <form
          onSubmit={handleSend}
          className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] shadow-xs space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 relative" ref={fromDropdownRef}>
              <label className="text-xs font-semibold text-[#334155] block">From Mail</label>
              <button
                type="button"
                onClick={() => setFromOpen((prev) => !prev)}
                className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-sm bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl text-left transition-colors focus:outline-none focus:ring-2 focus:ring-[#5227FF]/30 focus:border-[#5227FF] cursor-pointer"
                aria-haspopup="listbox"
                aria-expanded={fromOpen}
              >
                <div className="min-w-0 flex items-center gap-2">
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase font-bold rounded bg-[#5227FF]/10 text-[#5227FF] shrink-0">
                    {selectedSender.label}
                  </span>
                  <span className="text-xs font-mono text-[#0F172A] truncate">
                    {extractEmail(selectedSender.value)}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-150 ${
                    fromOpen ? "rotate-180 text-[#5227FF]" : ""
                  }`}
                />
              </button>

              {fromOpen && (
                <div
                  role="listbox"
                  className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[#E2E8F0] rounded-xl shadow-xl py-1.5 z-40 max-h-64 overflow-y-auto"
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
                        className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#5227FF]/8 text-[#5227FF]"
                            : "hover:bg-[#F8FAFC] text-[#0F172A]"
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="text-xs font-semibold block leading-tight">
                            {s.label}
                          </span>
                          <span className="text-[11px] font-mono text-[#64748B] block truncate mt-0.5">
                            {extractEmail(s.value)}
                          </span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#5227FF] shrink-0" />}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#334155] block">
                To <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="recipient@example.com (comma separated)"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5227FF]/30 focus:border-[#5227FF]"
              />
            </div>
          </div>

          {/* Optional CC / BCC / Reply-To Toggle */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5227FF] hover:underline cursor-pointer"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showAdvanced ? "rotate-180" : ""}`}
              />
              <span>{showAdvanced ? "Hide CC / BCC / Reply-To" : "Add CC, BCC, or Reply-To"}</span>
            </button>

            {showAdvanced && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 pt-3 border-t border-[#F1F5F9]">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#64748B] block">CC</label>
                  <input
                    type="text"
                    value={cc}
                    onChange={(e) => setCc(e.target.value)}
                    placeholder="cc@example.com"
                    className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#5227FF]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#64748B] block">BCC</label>
                  <input
                    type="text"
                    value={bcc}
                    onChange={(e) => setBcc(e.target.value)}
                    placeholder="bcc@example.com"
                    className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#5227FF]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-[#64748B] block">Reply-To</label>
                  <input
                    type="email"
                    value={replyTo}
                    onChange={(e) => setReplyTo(e.target.value)}
                    placeholder="reply@wolvexis..."
                    className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#5227FF]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Subject */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#334155] block">
              Subject <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Enter email subject..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5227FF]/30 focus:border-[#5227FF]"
            />
          </div>

          {/* Message Body */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#334155] block">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={8}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className="w-full px-3.5 py-3 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5227FF]/30 focus:border-[#5227FF] resize-y"
            />
          </div>

          {/* Attachments */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#334155]">Attachments</label>
              <span className="text-[11px] font-mono text-[#64748B]">
                {files.length > 0
                  ? `${files.length} file(s) • ${formatBytes(totalAttachmentSize)} / 20 MB`
                  : "Optional (max 20 MB total)"}
              </span>
            </div>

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
              className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-[#CBD5E1] hover:border-[#5227FF] rounded-xl bg-[#F8FAFC] hover:bg-[#5227FF]/5 text-xs font-semibold text-[#475569] hover:text-[#5227FF] transition-colors cursor-pointer"
            >
              <Paperclip className="w-4 h-4" />
              <span>Attach Files (PDF, Docs, Images, Zip)</span>
            </button>

            {files.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {files.map((file, idx) => (
                  <div
                    key={`${file.name}-${idx}`}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg text-xs text-[#0F172A]"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#5227FF] shrink-0" />
                    <span className="max-w-[180px] truncate font-medium">{file.name}</span>
                    <span className="text-[10px] font-mono text-[#64748B]">
                      ({formatBytes(file.size)})
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="text-[#64748B] hover:text-red-600 cursor-pointer"
                      aria-label={`Remove ${file.name}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Feedback Alert */}
          {sendFeedback && (
            <div
              className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
                sendFeedback.type === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-800"
              }`}
            >
              {sendFeedback.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              )}
              <div className="space-y-0.5">
                <p className="font-semibold">{sendFeedback.text}</p>
                {sendFeedback.resendId && (
                  <p className="font-mono text-[11px] opacity-85">
                    Resend ID: {sendFeedback.resendId}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Submit */}
          <div className="pt-1 flex justify-end">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#5227FF] hover:bg-[#4318FF] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              {sending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Mail</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Right: Mail Send Information & Logs */}
        <div className="lg:col-span-5 space-y-6">
          {/* Selected Mail Inspection Card */}
          {selectedMail && (
            <div className="bg-white p-5 rounded-2xl border border-[#5227FF]/30 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                  <Info className="w-4 h-4 text-[#5227FF]" />
                  <span>Mail Delivery Details</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMail(null)}
                  className="text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[#64748B]">Subject: </span>
                  <strong className="text-[#0F172A]">{selectedMail.subject}</strong>
                </div>
                <div>
                  <span className="text-[#64748B]">To: </span>
                  <span className="font-mono text-[#0F172A]">{selectedMail.to.join(", ")}</span>
                </div>
                <div>
                  <span className="text-[#64748B]">From: </span>
                  <span className="font-mono text-[#475569]">{selectedMail.from}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#64748B]">Dispatch Status:</span>
                  <span
                    className={`px-2 py-0.5 rounded font-mono text-[10.5px] font-bold uppercase ${
                      selectedMail.status === "sent"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {selectedMail.status}
                  </span>
                </div>

                {selectedMail.resendId && (
                  <div>
                    <span className="text-[#64748B]">Resend ID: </span>
                    <code className="font-mono text-[11px] bg-[#F8FAFC] px-1.5 py-0.5 rounded border border-[#E2E8F0]">
                      {selectedMail.resendId}
                    </code>
                  </div>
                )}

                {selectedMail.attachments.length > 0 && (
                  <div>
                    <span className="text-[#64748B] block mb-1">Attachments:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedMail.attachments.map((att, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded text-[11px] font-mono"
                        >
                          <Paperclip className="w-3 h-3 text-[#5227FF]" />
                          {att.filename} ({formatBytes(att.size)})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedMail.error && (
                  <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-red-700 font-mono text-[11px]">
                    Error: {selectedMail.error}
                  </div>
                )}

                {/* Live Resend API Event */}
                <div className="pt-2 border-t border-[#F1F5F9]">
                  {checkingInfo ? (
                    <div className="flex items-center gap-2 text-[#64748B]">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#5227FF]" />
                      <span>Checking live Resend delivery info...</span>
                    </div>
                  ) : liveInfo ? (
                    <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#0F172A]">Live Resend Event</span>
                        <span className="px-2 py-0.5 rounded bg-[#5227FF]/10 text-[#5227FF] font-mono text-[10.5px] font-bold uppercase">
                          {liveInfo.last_event || "sent"}
                        </span>
                      </div>
                      {liveInfo.created_at && (
                        <p className="text-[11px] text-[#64748B] font-mono">
                          Timestamp: {new Date(liveInfo.created_at).toLocaleString()}
                        </p>
                      )}
                    </div>
                  ) : liveError ? (
                    <p className="text-[11px] text-[#64748B] font-mono">
                      Resend lookup: {liveError}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          )}

          {/* Sent Mail History List */}
          <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold font-heading text-[#0F172A]">
                  Sent Mail Info
                </h2>
                <p className="text-xs text-[#64748B]">Recent outgoing emails &amp; status</p>
              </div>
              <button
                type="button"
                onClick={fetchMailLogs}
                disabled={loadingLogs}
                className="p-2 rounded-lg border border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#475569] transition-colors cursor-pointer"
                title="Refresh mail logs"
              >
                <RefreshCw className={`w-4 h-4 ${loadingLogs ? "animate-spin" : ""}`} />
              </button>
            </div>

            {loadingLogs && mailLogs.length === 0 ? (
              <div className="py-10 flex items-center justify-center text-xs text-[#64748B] gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading mail logs...</span>
              </div>
            ) : mailLogs.length === 0 ? (
              <div className="py-10 text-center text-xs text-[#94A3B8]">
                No composed emails sent yet. Send a mail on the left to see delivery logs here.
              </div>
            ) : (
              <div className="divide-y divide-[#F1F5F9] max-h-[540px] overflow-y-auto pr-1">
                {mailLogs.map((log) => (
                  <div key={log._id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-[#0F172A] line-clamp-1">
                        {log.subject}
                      </span>
                      <span
                        className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold shrink-0 ${
                          log.status === "sent"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {log.status}
                      </span>
                    </div>

                    <p className="text-xs text-[#475569] font-mono truncate">
                      To: {log.to.join(", ")}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] text-[#64748B]">
                      <div className="flex items-center gap-2">
                        <span>{new Date(log.createdAt).toLocaleString()}</span>
                        {log.attachments.length > 0 && (
                          <span className="inline-flex items-center gap-1 text-[#5227FF] font-medium">
                            <Paperclip className="w-3 h-3" />
                            {log.attachments.length}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => inspectMailInfo(log)}
                        className="text-[#5227FF] hover:underline font-semibold cursor-pointer"
                      >
                        Check Info &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
