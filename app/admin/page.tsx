import { getAdminSession } from "@/lib/auth/admin-auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { getInquiries, getApplications, getJobs } from "@/lib/db/repo"
import { connectToDatabase } from "@/lib/db/mongodb"
import {
  MessageSquare,
  Users,
  Briefcase,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Database,
  Send,
  AlertCircle,
  ExternalLink,
} from "lucide-react"

export default async function AdminDashboardPage() {
  const session = await getAdminSession()
  if (!session.authenticated) {
    redirect("/admin/login")
  }

  const dbStatus = await connectToDatabase()
  const inquiries = await getInquiries()
  const applications = await getApplications()
  const jobs = await getJobs(false)

  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length
  const newAppsCount = applications.filter((a) => a.status === "submitted").length
  const activeJobsCount = jobs.filter((j) => j.status === "active").length
  const acceptedAppsCount = applications.filter((a) => a.status === "accepted").length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-[#E2E8F0] shadow-xs">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#2563EB]">
            Wolvexis Operations Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-[#0F172A] mt-1">
            Executive Dashboard
          </h1>
          <p className="text-xs text-[#64748B] mt-1">
            Authenticated as: <strong className="text-[#0F172A]">{session.email}</strong>
          </p>
        </div>

        {/* Database Status Indicator & Quick Compose */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/mail"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Compose Mail</span>
          </Link>
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono font-semibold bg-[#F8FAFC] border-[#E2E8F0]">
            <Database className="w-4 h-4 text-[#2563EB]" />
            <span>
              {dbStatus.isConnected ? (
                <span className="text-emerald-700">MongoDB Atlas Connected</span>
              ) : dbStatus.isPlaceholder ? (
                <span className="text-amber-700">Fallback Store (Placeholder in .env)</span>
              ) : (
                <span className="text-slate-600">Local Repository Active</span>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Inquiries */}
        <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[#64748B]">
            <span className="text-xs font-mono uppercase tracking-wider font-semibold">
              Client Inquiries
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-heading text-[#0F172A]">
            {inquiries.length}
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              {newInquiriesCount} New RFQs
            </span>
            <Link href="/admin/messages" className="text-[#2563EB] hover:underline ml-auto">
              View All &rarr;
            </Link>
          </div>
        </div>

        {/* Candidate Applications */}
        <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[#64748B]">
            <span className="text-xs font-mono uppercase tracking-wider font-semibold">
              Applications
            </span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-heading text-[#0F172A]">
            {applications.length}
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
              {newAppsCount} Under Review
            </span>
            <Link href="/admin/applications" className="text-[#2563EB] hover:underline ml-auto">
              View All &rarr;
            </Link>
          </div>
        </div>

        {/* Active Openings */}
        <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[#64748B]">
            <span className="text-xs font-mono uppercase tracking-wider font-semibold">
              Active Postings
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-heading text-[#0F172A]">
            {activeJobsCount}
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#64748B]">5 Internships + 2 Jobs</span>
            <Link href="/admin/jobs" className="text-[#2563EB] hover:underline ml-auto">
              Manage &rarr;
            </Link>
          </div>
        </div>

        {/* Accepted / Onboarded */}
        <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs space-y-2">
          <div className="flex items-center justify-between text-[#64748B]">
            <span className="text-xs font-mono uppercase tracking-wider font-semibold">
              Accepted Candidates
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-heading text-[#0F172A]">
            {acceptedAppsCount}
          </div>
          <div className="text-xs text-[#64748B]">
            <span>Onboarding emails enabled</span>
          </div>
        </div>
      </div>

      {/* Split Section: Recent Inquiries & Recent Applications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Inquiries */}
        <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xs p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold font-heading text-[#0F172A]">
                Recent Inquiries &amp; RFQs
              </h2>
              <p className="text-xs text-[#64748B]">Prospective client project requests</p>
            </div>
            <Link
              href="/admin/messages"
              className="text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Manage ({inquiries.length}) &rarr;
            </Link>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {inquiries.slice(0, 4).map((inq) => (
              <div key={inq._id} className="py-4 space-y-1.5 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-[#0F172A]">{inq.name}</span>
                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                      inq.status === "new"
                        ? "bg-blue-100 text-blue-800"
                        : inq.status === "contacted"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {inq.status}
                  </span>
                </div>
                <div className="text-xs text-[#475569] flex items-center gap-2">
                  <span className="font-mono text-[#2563EB]">{inq.service}</span>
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
        <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xs p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold font-heading text-[#0F172A]">
                Recent Applications
              </h2>
              <p className="text-xs text-[#64748B]">Internship &amp; engineering applicants</p>
            </div>
            <Link
              href="/admin/applications"
              className="text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Review ({applications.length}) &rarr;
            </Link>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {applications.slice(0, 4).map((app) => (
              <div key={app._id} className="py-4 space-y-1.5 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-[#0F172A]">{app.name}</span>
                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                      app.status === "accepted"
                        ? "bg-emerald-100 text-emerald-800"
                        : app.status === "submitted"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {app.status.replace("_", " ")}
                  </span>
                </div>
                <div className="text-xs text-[#475569] flex items-center gap-2">
                  <span className="font-mono text-[#2563EB]">{app.roleTitle}</span>
                  <span>&bull; {app.email}</span>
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
              <p className="text-xs text-[#94A3B8] py-8 text-center">No applications received yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
