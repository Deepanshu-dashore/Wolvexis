import { getAdminSession } from "@/lib/auth/admin-auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { getInquiries, getApplications, getJobs, getMailLogs } from "@/lib/db/repo"
import { connectToDatabase } from "@/lib/db/mongodb"
import { DbCheckButton } from "@/components/admin/db-check-button"
import {
  MessageSquare,
  Users,
  Briefcase,
  CheckCircle2,
  Send,
  ExternalLink,
  Award,
  Sparkles,
  ArrowUpRight,
  Clock,
  Calendar,
  Plus,
} from "lucide-react"

export default async function AdminDashboardPage() {
  const session = await getAdminSession()
  if (!session.authenticated) {
    redirect("/admin/login")
  }

  const [dbStatus, inquiries, applications, jobs, mailLogs] = await Promise.all([
    connectToDatabase(),
    getInquiries(),
    getApplications(),
    getJobs(false),
    getMailLogs(25),
  ])

  const adminName = session.email
    ? session.email
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
    : "Admin"

  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length
  const pendingReviewCount = applications.filter((a) =>
    ["submitted", "under_review", "interview"].includes(a.status)
  ).length
  const onboardedOrActiveCount = applications.filter((a) =>
    ["accepted", "onboarded", "in_progress"].includes(a.status)
  ).length
  const certIssuedCount = applications.filter((a) => a.status === "certificate_issued").length
  const activeJobsCount = jobs.filter((j) => j.status === "active").length

  const totalApps = Math.max(applications.length, 1)
  const internshipCount = applications.filter((a) => a.type === "internship").length
  const fullTimeCount = applications.filter((a) => a.type === "job").length
  const internshipPct = applications.length
    ? Math.round((internshipCount / totalApps) * 100)
    : 0
  const fullTimePct = applications.length
    ? Math.max(0, 100 - internshipPct)
    : 0
  const certPct = applications.length
    ? Math.round((certIssuedCount / totalApps) * 100)
    : 0

  // Dynamic current 7-day strip (Mon-Sun centered around today)
  const now = new Date()
  const monthYearLabel = now.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })
  const dayOfWeek = now.getDay() // 0 Sun .. 6 Sat
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now)
    d.setDate(now.getDate() + mondayOffset + i)
    return {
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
      date: d.getDate(),
      isToday: d.toDateString() === now.toDateString(),
    }
  })

  // 5-row pipeline intensity matrix using live counts
  const submittedCount = applications.filter((a) => a.status === "submitted").length
  const reviewCount = applications.filter(
    (a) => a.status === "under_review" || a.status === "interview"
  ).length
  const matrixRows = [
    { label: "SUB", name: "Submitted", count: submittedCount },
    { label: "REV", name: "Review / Int", count: reviewCount },
    { label: "ONB", name: "Onboarded", count: onboardedOrActiveCount },
    { label: "CRT", name: "Certified", count: certIssuedCount },
    { label: "RFQ", name: "Client RFQs", count: inquiries.length },
  ]
  const maxMatrixCount = Math.max(1, ...matrixRows.map((r) => r.count))

  const latestApp = applications[0]
  const latestInq = inquiries[0]

  const getStatusChipStyle = (status: string) => {
    switch (status) {
      case "accepted":
      case "onboarded":
      case "certificate_issued":
        return "bg-emerald-50 text-emerald-700 border-emerald-200"
      case "in_progress":
        return "bg-indigo-50 text-indigo-700 border-indigo-200"
      case "interview":
        return "bg-purple-50 text-purple-700 border-purple-200"
      case "under_review":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "rejected":
        return "bg-slate-100 text-slate-600 border-slate-200"
      default:
        return "bg-amber-50 text-amber-800 border-amber-200"
    }
  }

  return (
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
              {/* Greeting & Top Controls */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="text-2xl sm:text-3xl font-bold font-heading text-[#0F172A] tracking-tight">
                    <span className="text-[#94A3B8] font-medium">Hi,</span> {adminName}!
                  </h1>
                    <p className="text-lg sm:text-2xl font-semibold text-[#1E293B] tracking-tight">
                      What do you want to manage today?
                    </p>
                </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <DbCheckButton
                      initialConnected={dbStatus.isConnected}
                      initialIsPlaceholder={dbStatus.isPlaceholder}
                      variant="dashboard"
                    />
                    <Link
                      href="/admin/mail"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#7C3AED] hover:opacity-95 text-white text-xs font-bold shadow-xs transition-all"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Compose Mail</span>
                    </Link>
                  </div>
                </div>

                        {/* ========================================================
          TOP BENTO ROW (3-Card Reference Layout in Crisp White)
      ======================================================== */}
                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                          {/* Card 1: Featured Candidate Pool Card */}
                          <div className="xl:col-span-4 bg-white rounded-3xl border border-[#E6E8F0] p-6 shadow-2xs flex flex-col justify-between space-y-5">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5">
                                <div className="w-9 h-9 rounded-full bg-[#F3F1FF] text-[#635BFF] flex items-center justify-center border border-[#E4DDFF]">
                                  <Users className="w-4 h-4" />
                                </div>
                                <span className="text-sm font-semibold text-[#0F172A]">Candidates</span>
                              </div>
                              <Link
                                href="/admin/applications"
                                className="px-3 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[11px] font-semibold text-[#475569] transition-colors"
                              >
                                View all
                              </Link>
                            </div>

                              <div className="space-y-1">
                                <div className="text-4xl font-bold font-heading text-[#0F172A] tabular-nums">
                                  {applications.length}
                                </div>
                                <p className="text-xs text-[#64748B]">
                                  Total applicants across internship &amp; full-time tracks
                                </p>
                              </div>

                                  {/* Segmented Distribution Visual */}
                                  <div className="space-y-2.5 pt-2">
                                    <div className="flex items-center justify-between text-[11px] font-mono text-[#475569]">
                                      <span>Track Split</span>
                                      <span className="px-2 py-0.5 rounded-full bg-[#F3F1FF] text-[#4F46E5] font-semibold">
                                        {certIssuedCount} Certified ({certPct}%)
                                      </span>
                                    </div>
                                    <div className="h-12 w-full rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-1.5 flex items-center gap-1.5 overflow-hidden">
                                      <div
                                        style={{ width: `${Math.max(18, internshipPct)}%` }}
                                        className="h-full rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#635BFF] flex items-center px-3 text-[11px] font-mono font-bold text-white transition-all"
                                      >
                                        {internshipCount}
                                      </div>
                                      <div
                                        style={{ width: `${Math.max(14, fullTimePct)}%` }}
                                        className="h-full rounded-xl bg-[#EDE9FE] border border-[#DDD6FE] flex items-center justify-center px-2 text-[11px] font-mono font-bold text-[#5B21B6]"
                                      >
                                        {fullTimeCount}
                                      </div>
                                    </div>
                                    <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B]">
                                      <span>Internships ({internshipPct}%)</span>
                                      <span>Full-Time ({fullTimePct}%)</span>
                                    </div>
                                  </div>
                              </div>

                              {/* Card 2: Center Wolvexis Intelligence Banner (White Luminous Gradient) */}
                              <div className="xl:col-span-4 rounded-3xl border border-[#DDD6FE] bg-gradient-to-br from-white via-[#F5F3FF] to-[#FFFBEB] p-6 shadow-xs relative overflow-hidden flex flex-col justify-between">
                                {/* Decorative Soft Pastel Abstract Accent */}
                                <div
                                  aria-hidden="true"
                                  className="absolute -bottom-10 -right-10 w-52 h-52 rounded-full bg-gradient-to-tr from-[#C4B5FD]/50 via-[#FDE68A]/50 to-[#93C5FD]/40 blur-2xl pointer-events-none"
                                />
                                <div
                                  aria-hidden="true"
                                  className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-[#E0E7FF]/50 blur-2xl pointer-events-none"
                                />

                                <div className="relative z-10 text-center space-y-2 pt-2">
                                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#E4DDFF] text-[10px] font-mono font-bold uppercase tracking-wider text-[#5B21B6] shadow-2xs">
                                    <Sparkles className="w-3 h-3 text-[#7C3AED]" />
                                    <span>Executive Workspace</span>
                                  </span>
                                    <h2 className="text-2xl font-bold font-heading bg-gradient-to-r from-[#2563EB] via-[#635BFF] to-[#D97706] bg-clip-text text-transparent pt-1">
                                      Wolvexis Intelligence
                                    </h2>
                                    <p className="text-xs text-[#475569] leading-relaxed max-w-xs mx-auto">
                                      Manage recruitment workflows, dynamic offer letters, completion certificates &amp; official correspondence in one place.
                                    </p>
                                </div>

                                <div className="relative z-10 grid grid-cols-2 gap-2.5 pt-6">
                                  <Link
                                    href="/admin/applications"
                                    className="p-3 rounded-2xl bg-white/90 hover:bg-white border border-[#E6E8F0] shadow-2xs transition-all group"
                                  >
                                    <span className="text-[10px] font-mono uppercase text-[#64748B] block">
                                      Review Queue
                                    </span>
                                    <span className="text-xs font-bold text-[#0F172A] flex items-center justify-between mt-0.5">
                                      <span>{pendingReviewCount} Pending</span>
                                      <ArrowUpRight className="w-3.5 h-3.5 text-[#635BFF] group-hover:translate-x-0.5 transition-transform" />
                                    </span>
                                  </Link>
                                  <Link
                                    href="/admin/jobs"
                                    className="p-3 rounded-2xl bg-white/90 hover:bg-white border border-[#E6E8F0] shadow-2xs transition-all group"
                                  >
                                    <span className="text-[10px] font-mono uppercase text-[#64748B] block">
                                      Open Tracks
                                    </span>
                                    <span className="text-xs font-bold text-[#0F172A] flex items-center justify-between mt-0.5">
                                      <span>{activeJobsCount} Active</span>
                                      <ArrowUpRight className="w-3.5 h-3.5 text-[#635BFF] group-hover:translate-x-0.5 transition-transform" />
                                    </span>
                                  </Link>
                                </div>
                              </div>

                                    {/* Card 3: Calendar & Latest Activity Column */}
                                    <div className="xl:col-span-4 bg-white rounded-3xl border border-[#E6E8F0] p-6 shadow-2xs flex flex-col justify-between space-y-4">
                                      <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                          <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                                            <Calendar className="w-4 h-4 text-[#635BFF]" />
                                            <span>{monthYearLabel}</span>
                                          </div>
                                          <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#F3F1FF] text-[#5B21B6] font-bold">
                                            Live Week
                                          </span>
                                        </div>

                                        {/* 7-Day Strip */}
                                        <div className="grid grid-cols-7 gap-1 text-center pt-1">
                                          {weekDays.map((d) => (
                                            <div key={d.date} className="space-y-1">
                                              <span className="text-[10px] font-mono text-[#94A3B8] block">
                                                {d.label}
                                              </span>
                                              <div
                                                className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center text-xs font-mono font-semibold ${d.isToday
                                                    ? "bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] text-white shadow-xs"
                                                    : "text-[#334155] hover:bg-[#F8FAFC]"
                                                  }`}
                                              >
                                                {d.date}
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>

                                        {/* 2 Compact Real Activity Cards */}
                                        <div className="space-y-2.5">
                                          {latestApp ? (
                                            <Link
                                              href="/admin/applications"
                                              className="block p-3 rounded-2xl bg-[#F8FAFC] hover:bg-[#F3F1FF]/60 border border-[#E6E8F0] transition-colors space-y-1"
                                            >
                                              <div className="flex items-center justify-between gap-2">
                                                <span className="text-xs font-bold text-[#0F172A] truncate">
                                                  {latestApp.name}
                                                </span>
                                                <span
                                                  className={`text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded-full border ${getStatusChipStyle(
                                                    latestApp.status
                                                  )}`}
                                                >
                                                  {latestApp.status.replace(/_/g, " ")}
                                                </span>
                                              </div>
                                              <p className="text-[11px] text-[#64748B] truncate">
                                                {latestApp.roleTitle} &bull; {latestApp.referenceId}
                                              </p>
                                            </Link>
                                          ) : (
                                            <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E6E8F0] text-xs text-[#94A3B8]">
                                              No candidate submissions yet.
                                            </div>
                                          )}

                                          {latestInq ? (
                                            <Link
                                              href="/admin/messages"
                                              className="block p-3 rounded-2xl bg-[#F8FAFC] hover:bg-[#F3F1FF]/60 border border-[#E6E8F0] transition-colors space-y-1"
                                            >
                                              <div className="flex items-center justify-between gap-2">
                                                <span className="text-xs font-bold text-[#0F172A] truncate">
                                                  RFQ: {latestInq.name}
                                                </span>
                                                <span className="text-[10px] font-mono text-[#64748B]">
                                                  {latestInq.service}
                                                </span>
                                              </div>
                                              <p className="text-[11px] text-[#64748B] truncate">{latestInq.message}</p>
                                            </Link>
                                          ) : (
                                            <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E6E8F0] text-xs text-[#94A3B8]">
                                              No client inquiries logged yet.
                                            </div>
                                          )}
                                        </div>

                                        <Link
                                          href="/admin/mail"
                                          className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#EDE9FE] to-[#E0E7FF] hover:from-[#DDD6FE] hover:to-[#C7D2FE] border border-[#C4B5FD] text-[#4C1D95] text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                                        >
                                          <Plus className="w-3.5 h-3.5" />
                                          <span>Dispatch Official Email</span>
                                        </Link>
                                      </div>
                                    </div>

                                          {/* ========================================================
          MIDDLE BENTO ROW (2x2 White KPI Grid + Pipeline Heatmap)
      ======================================================== */}
                                          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                                            {/* Left 2x2 KPI Cards */}
                                            <div className="xl:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                                              {/* Card 1: Inquiries */}
                                              <div className="bg-white rounded-3xl border border-[#E6E8F0] p-6 shadow-2xs flex flex-col justify-between space-y-4">
                                                <div className="flex items-center justify-between">
                                                  <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center border border-blue-100">
                                                      <MessageSquare className="w-4 h-4" />
                                                    </div>
                                                    <span className="text-xs font-semibold text-[#334155]">Client Inquiries</span>
                                                  </div>
                                                  <Link
                                                    href="/admin/messages"
                                                    className="px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[11px] font-semibold text-[#475569]"
                                                  >
                                                    View all
                                                  </Link>
                                                </div>
                                                <div>
                                                  <div className="text-3xl font-bold font-heading text-[#0F172A] tabular-nums">
                                                    {inquiries.length}
                                                  </div>
                                                  <p className="text-xs text-[#64748B] mt-1">
                                                    <strong className="text-[#2563EB]">{newInquiriesCount}</strong> awaiting response
                                                  </p>
                                                </div>
                                              </div>

                                                {/* Card 2: Pending Review */}
                                                <div className="bg-white rounded-3xl border border-[#E6E8F0] p-6 shadow-2xs flex flex-col justify-between space-y-4">
                                                  <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                      <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
                                                        <Clock className="w-4 h-4" />
                                                      </div>
                                                      <span className="text-xs font-semibold text-[#334155]">Pending Review</span>
                                                    </div>
                                                    <Link
                                                      href="/admin/applications"
                                                      className="px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[11px] font-semibold text-[#475569]"
                                                    >
                                                      View all
                                                    </Link>
                                                  </div>
                                                  <div>
                                                    <div className="text-3xl font-bold font-heading text-[#0F172A] tabular-nums">
                                                      {pendingReviewCount}
                                                    </div>
                                                    <p className="text-xs text-[#64748B] mt-1">
                                                      Submitted, under review &amp; interview stage
                                                    </p>
                                                  </div>
                                                </div>

                                                  {/* Card 3: Onboarded & Active */}
                                                  <div className="bg-white rounded-3xl border border-[#E6E8F0] p-6 shadow-2xs flex flex-col justify-between space-y-4">
                                                    <div className="flex items-center justify-between">
                                                      <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-full bg-indigo-50 text-[#635BFF] flex items-center justify-center border border-indigo-100">
                                                          <Briefcase className="w-4 h-4" />
                                                        </div>
                                                        <span className="text-xs font-semibold text-[#334155]">Active &amp; Onboarded</span>
                                                      </div>
                                                      <Link
                                                        href="/admin/applications"
                                                        className="px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[11px] font-semibold text-[#475569]"
                                                      >
                                                        View all
                                                      </Link>
                                                    </div>
                                                    <div>
                                                      <div className="text-3xl font-bold font-heading text-[#0F172A] tabular-nums">
                                                        {onboardedOrActiveCount}
                                                      </div>
                                                      <p className="text-xs text-[#64748B] mt-1">
                                                        {activeJobsCount} active openings on careers desk
                                                      </p>
                                                    </div>
                                                  </div>

                                                  {/* Card 4: Certificates Issued */}
                                                  <div className="bg-white rounded-3xl border border-[#E6E8F0] p-6 shadow-2xs flex flex-col justify-between space-y-4">
                                                    <div className="flex items-center justify-between">
                                                      <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                                                          <Award className="w-4 h-4" />
                                                        </div>
                                                        <span className="text-xs font-semibold text-[#334155]">Certified Alumni</span>
                                                      </div>
                                                      <Link
                                                        href="/admin/mail"
                                                        className="px-2.5 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[11px] font-semibold text-[#475569]"
                                                      >
                                                        Mail Logs
                                                      </Link>
                                                    </div>
                                                    <div>
                                                      <div className="text-3xl font-bold font-heading text-[#0F172A] tabular-nums">
                                                        {certIssuedCount}
                                                      </div>
                                                      <p className="text-xs text-[#64748B] mt-1">
                                                        <strong className="text-emerald-700">{mailLogs.length}</strong> recent emails logged
                                                      </p>
                                                    </div>
                                                  </div>
                                                </div>

                                                      {/* Right Heatmap Matrix Card (Matching "Weekly Engagement" in White Theme) */}
                                                      <div className="xl:col-span-6 bg-white rounded-3xl border border-[#E6E8F0] p-6 shadow-2xs flex flex-col justify-between space-y-5">
                                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                                          <div className="flex items-center gap-2.5">
                                                            <div className="w-8 h-8 rounded-full bg-[#F3F1FF] text-[#635BFF] flex items-center justify-center border border-[#E4DDFF]">
                                                              <CheckCircle2 className="w-4 h-4" />
                                                            </div>
                                                            <div>
                                                              <h2 className="text-sm font-bold font-heading text-[#0F172A]">
                                                                Pipeline Intensity Matrix
                                                              </h2>
                                                              <p className="text-[11px] text-[#64748B]">
                                                                Live distribution across recruitment &amp; inquiry queues
                                                              </p>
                                                            </div>
                                                          </div>

                                                          <Link
                                                            href="/admin/applications"
                                                            className="px-3 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[11px] font-semibold text-[#475569]"
                                                          >
                                                            View all
                                                          </Link>
                                                        </div>

                                                          {/* Legend */}
                                                          <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#64748B]">
                                                            <span className="inline-flex items-center gap-1.5">
                                                              <span className="w-2.5 h-2.5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0]" />
                                                              <span>Idle</span>
                                                            </span>
                                                            <span className="inline-flex items-center gap-1.5">
                                                              <span className="w-2.5 h-2.5 rounded-full bg-[#DDD6FE]" />
                                                              <span>Low</span>
                                                            </span>
                                                            <span className="inline-flex items-center gap-1.5">
                                                              <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA]" />
                                                              <span>Medium</span>
                                                            </span>
                                                            <span className="inline-flex items-center gap-1.5">
                                                              <span className="w-2.5 h-2.5 rounded-full bg-[#635BFF]" />
                                                              <span>Peak</span>
                                                            </span>
                                                          </div>

                                                            {/* 5x8 Tile Grid */}
                                                            <div className="space-y-2.5">
                                                              {matrixRows.map((row) => {
                                                                const filledCells =
                                                                  row.count === 0
                                                                    ? 0
                                                                    : Math.max(1, Math.min(8, Math.round((row.count / maxMatrixCount) * 8)))
                                                                return (
                                                                  <div key={row.label} className="flex items-center gap-3">
                                                                    <span
                                                                      className="w-10 text-[11px] font-mono font-semibold text-[#64748B] shrink-0"
                                                                      title={row.name}
                                                                    >
                                                                      {row.label}
                                                                    </span>
                                                                    <div className="flex-1 grid grid-cols-8 gap-1.5">
                                                                      {Array.from({ length: 8 }, (_, colIdx) => {
                                                                        const active = colIdx < filledCells
                                                                        const intensityClass = !active
                                                                          ? "bg-[#F8FAFC] border border-[#E2E8F0]"
                                                                          : colIdx >= 6
                                                                            ? "bg-[#635BFF] border border-[#635BFF]"
                                                                            : colIdx >= 3
                                                                              ? "bg-[#A78BFA] border border-[#8B5CF6]"
                                                                              : "bg-[#DDD6FE] border border-[#C4B5FD]"
                                                                        return (
                                                                          <div
                                                                            key={colIdx}
                                                                            className={`h-7 rounded-lg transition-colors ${intensityClass}`}
                                                                            title={`${row.name}: ${row.count}`}
                                                                          />
                                                                        )
                                                                      })}
                                                                    </div>
                                                                    <span className="w-8 text-right text-xs font-mono font-bold text-[#0F172A] tabular-nums">
                                                                      {row.count}
                                                                    </span>
                                                                  </div>
                                                                )
                                                              })}
                                                            </div>
                                                          </div>
                                                        </div>

                                                          {/* ========================================================
          BOTTOM SPLIT SECTION (Recent Inquiries & Recent Candidates)
      ======================================================== */}
                                                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                                            {/* Recent Inquiries */}
                                                              <div className="bg-white rounded-3xl border border-[#E6E8F0] shadow-2xs p-6 space-y-4">
                                                                <div className="flex items-center justify-between">
                                                                  <div>
                                                                      <h2 className="text-base font-bold font-heading text-[#0F172A]">
                                                                        Recent Inquiries &amp; RFQs
                                                                      </h2>
                                                                      <p className="text-xs text-[#64748B]">Prospective client project requests</p>
                                                                  </div>
                                                                  <Link
                                                                    href="/admin/messages"
                                                                    className="text-xs font-semibold text-[#635BFF] hover:underline"
                                                                  >
                                                                    Manage ({inquiries.length}) &rarr;
                                                                  </Link>
                                                                </div>

                                                                  <div className="divide-y divide-[#EEF0F6]">
                                                                    {inquiries.slice(0, 4).map((inq) => (
                                                                        <div key={inq._id} className="py-3.5 space-y-1 first:pt-0 last:pb-0">
                                                                          <div className="flex items-center justify-between gap-2">
                                                                            <span className="font-semibold text-sm text-[#0F172A]">{inq.name}</span>
                                                                            <span
                                                                                      ? "bg-blue-50 text-blue-700 border border-blue-200"
                                                                                      : inq.status === "contacted"
                                                                                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                                                                          : "bg-slate-100 text-slate-600 border border-slate-200"
                    }`}
                  >
                    {inq.status}
                  </span>
                </div>
                <div className="text-xs text-[#475569] flex items-center gap-2">
                  <span className="font-mono text-[#635BFF]">{inq.service}</span>
                  {inq.company && <span>&bull; {inq.company}</span>}
                </div>
                <p className="text-xs text-[#64748B] line-clamp-2">{inq.message}</p>
              </div>
            ))}
            {inquiries.length === 0 && (
              <p className="text-xs text-[#94A3B8] py-8 text-center">No inquiries logged yet.</p>
            )}
          </div>
        </div>

        {/* Recent Candidate Applications */}
        <div className="bg-white rounded-3xl border border-[#E6E8F0] shadow-2xs p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold font-heading text-[#0F172A]">
                Recent Applications
              </h2>
              <p className="text-xs text-[#64748B]">Internship &amp; engineering applicants</p>
            </div>
            <Link
              href="/admin/applications"
              className="text-xs font-semibold text-[#635BFF] hover:underline"
            >
              Review ({applications.length}) &rarr;
            </Link>
          </div>

          <div className="divide-y divide-[#EEF0F6]">
            {applications.slice(0, 4).map((app) => (
              <div key={app._id} className="py-3.5 space-y-1 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-[#0F172A]">{app.name}</span>
                  <span
                                                                            className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full font-bold border ${getStatusChipStyle(
                                                                              app.status
                                                                            )}`}
                  >
                                                                            {app.status.replace(/_/g, " ")}
                                                                          </span>
                                                                        </div>
                                                                          <div className="text-xs text-[#475569] flex items-center gap-2 truncate">
                                                                            <span className="font-mono text-[#635BFF]">{app.roleTitle}</span>
                                                                            <span className="truncate">&bull; {app.email}</span>
                                                                          </div>
                                                                          <div className="flex items-center gap-3 pt-1 text-xs">
                                                                            <a
                                                                              href={app.resumeUrl}
                                                                              target="_blank"
                                                                              rel="noreferrer"
                                                                              className="text-[#2563EB] hover:underline flex items-center gap-1"
                                                                            >
                                                                              <span>View Resume</span>
                                                                              <ExternalLink className="w-3 h-3" />
                                                                            </a>
                                                                            {app.githubUrl && (
                                                                              <a
                                                                                href={app.githubUrl}
                                                                                target="_blank"
                                                                                rel="noreferrer"
                                                                                className="text-[#64748B] hover:text-[#0F172A]"
                                                                              >
                                                                                GitHub Profile
                                                                              </a>
                                                                            )}
                                                                          </div>
                                                                        </div>
            ))}
                                                                        {applications.length === 0 && (
              <p className="text-xs text-[#94A3B8] py-8 text-center">
                No applications received yet.
              </p>
                                                                        )}
                                                                      </div>
        </div>
                                                                </div>
                                                              </div>
                                                              )
}
