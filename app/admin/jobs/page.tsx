"use client"

import React, { useState, useEffect } from "react"
import {
  Briefcase,
  Plus,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Database,
  Tag,
  AlertCircle,
} from "lucide-react"

interface JobItem {
  _id: string
  title: string
  slug: string
  type: string
  track: string
  department: string
  location: string
  stipendOrSalary: string
  focus: string
  description: string
  status: "active" | "closed"
  featured: boolean
}

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<JobItem[]>([])
  const [loading, setLoading] = useState(true)
  const [seeding, setSeeding] = useState(false)
  const [seedMessage, setSeedMessage] = useState("")

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/jobs")
      const data = await res.json()
      if (data.success) {
        setJobs(data.jobs)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "closed" : "active"
    try {
      const res = await fetch("/api/admin/jobs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      })
      if (res.ok) {
        setJobs((prev) =>
          prev.map((j) => (j._id === id ? { ...j, status: newStatus } : j))
        )
      }
    } catch (e) {
      console.error(e)
    }
  }

  const handleSeedDatabase = async () => {
    setSeeding(true)
    setSeedMessage("")
    try {
      const res = await fetch("/api/seed", { method: "POST" })
      const data = await res.json()
      if (data.success) {
        setSeedMessage("Database successfully initialized with initial jobs & internships!")
        fetchJobs()
      } else {
        setSeedMessage("Seeding note: " + (data.error || "Completed"))
      }
    } catch (e: any) {
      setSeedMessage("Seeding failed: " + e.message)
    } finally {
      setSeeding(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-[#0F172A]">
            Manage Jobs &amp; Internships
          </h1>
          <p className="text-xs text-[#64748B]">
            Configure active engineering tracks, unpaid internship programs, and database postings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSeedDatabase}
            disabled={seeding}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#93C5FD] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-xs cursor-pointer"
          >
            <Database className="w-3.5 h-3.5" />
            <span>{seeding ? "Seeding..." : "Seed Default Roles"}</span>
          </button>

          <button
            onClick={fetchJobs}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#CBD5E1] rounded-xl text-xs font-semibold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {seedMessage && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl text-blue-800 text-xs flex items-center gap-2 font-mono">
          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
          <span>{seedMessage}</span>
        </div>
      )}

      {/* Jobs & Internships List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <div
            key={job._id}
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs p-6 space-y-4 hover:border-[#2563EB]/40 transition-colors flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                    job.type === "Internship"
                      ? "bg-amber-50 text-amber-800 border border-amber-200"
                      : "bg-purple-50 text-purple-800 border border-purple-200"
                  }`}
                >
                  {job.type}
                </span>

                <span
                  className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                    job.status === "active"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {job.status.toUpperCase()}
                </span>
              </div>

              <h2 className="text-lg font-bold font-heading text-[#0F172A]">
                {job.title}
              </h2>
              <p className="text-xs font-mono text-[#2563EB] font-semibold">{job.focus}</p>
              <p className="text-xs text-[#64748B] leading-relaxed line-clamp-3">
                {job.description}
              </p>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
              <span className="text-[11px] font-mono text-[#64748B]">
                {job.location}
              </span>

              <button
                onClick={() => handleToggleStatus(job._id, job.status)}
                className={`px-3 py-1.5 rounded-lg font-semibold text-xs transition-colors cursor-pointer ${
                  job.status === "active"
                    ? "bg-red-50 text-red-700 hover:bg-red-100"
                    : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                }`}
              >
                {job.status === "active" ? "Deactivate Role" : "Activate Role"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
