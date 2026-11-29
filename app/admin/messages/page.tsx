"use client"

import React, { useState, useEffect } from "react"
import {
  MessageSquare,
  Search,
  Mail,
  CheckCircle2,
  Clock,
  Archive,
  RefreshCw,
  ExternalLink,
  Building,
} from "lucide-react"

interface InquiryItem {
  _id: string
  referenceId: string
  name: string
  email: string
  company?: string
  service: string
  budget?: string
  message: string
  status: "new" | "in_review" | "contacted" | "archived"
  notes?: string
  createdAt: string
}

export default function AdminMessagesPage() {
  const [inquiries, setInquiries] = useState<InquiryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>("all")
  const [search, setSearch] = useState("")
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryItem | null>(null)
  const [updating, setUpdating] = useState(false)

  const fetchInquiries = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/inquiries")
      const data = await res.json()
      if (data.success) {
        setInquiries(data.inquiries)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInquiries()
  }, [])

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setUpdating(true)
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      })
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((item) =>
            item._id === id || item.referenceId === id
              ? { ...item, status: newStatus as any }
              : item
          )
        )
        if (selectedInquiry) {
          setSelectedInquiry({ ...selectedInquiry, status: newStatus as any })
        }
      }
    } catch (e) {
      console.error(e)
    } finally {
      setUpdating(false)
    }
  }

  const filteredInquiries = inquiries.filter((inq) => {
    if (filter !== "all" && inq.status !== filter) return false
    if (search.trim()) {
      const q = search.toLowerCase()
      const matchName = inq.name.toLowerCase().includes(q)
      const matchEmail = inq.email.toLowerCase().includes(q)
      const matchRef = inq.referenceId.toLowerCase().includes(q)
      const matchService = inq.service.toLowerCase().includes(q)
      return matchName || matchEmail || matchRef || matchService
    }
    return true
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-[#0F172A]">
            Client Inquiries &amp; RFQs
          </h1>
          <p className="text-xs text-[#64748B]">
            Review, status-tag, and follow up with enterprise RFQ inquiries.
          </p>
        </div>

        <button
          onClick={fetchInquiries}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#CBD5E1] rounded-xl text-xs font-semibold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
          {["all", "new", "in_review", "contacted", "archived"].map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-colors ${
                filter === st
                  ? "bg-[#2563EB] text-white shadow-xs"
                  : "text-[#64748B] hover:bg-[#F1F5F9]"
              }`}
            >
              {st.replace("_", " ")}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search inquiries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          />
        </div>
      </div>

      {/* Inquiries Table */}
      <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] font-mono text-[#64748B] uppercase">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Ref ID</th>
                <th className="py-3.5 px-4 font-semibold">Client Name</th>
                <th className="py-3.5 px-4 font-semibold">Discipline</th>
                <th className="py-3.5 px-4 font-semibold">Budget</th>
                <th className="py-3.5 px-4 font-semibold">Date</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filteredInquiries.map((inq) => (
                <tr
                  key={inq._id}
                  onClick={() => setSelectedInquiry(inq)}
                  className="hover:bg-[#F8FAFC] cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-4 font-mono font-bold text-[#2563EB]">
                    {inq.referenceId}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-[#0F172A] block">{inq.name}</span>
                    <span className="text-[#64748B] text-[11px] block">{inq.email}</span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-[#334155]">{inq.service}</td>
                  <td className="py-3.5 px-4 text-[#64748B]">{inq.budget || "—"}</td>
                  <td className="py-3.5 px-4 text-[#64748B] font-mono text-[11px]">
                    {new Date(inq.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full ${
                        inq.status === "new"
                          ? "bg-blue-100 text-blue-800"
                          : inq.status === "contacted"
                          ? "bg-emerald-100 text-emerald-800"
                          : inq.status === "in_review"
                          ? "bg-purple-100 text-purple-800"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {inq.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedInquiry(inq)
                      }}
                      className="px-3 py-1 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] rounded-lg text-xs font-semibold"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
              {filteredInquiries.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#94A3B8] font-mono">
                    No matching inquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-[#E2E8F0]">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <span className="text-[11px] font-mono text-[#2563EB] font-bold">
                  {selectedInquiry.referenceId}
                </span>
                <h2 className="text-xl font-bold font-heading text-[#0F172A]">
                  {selectedInquiry.name}
                </h2>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="text-[#64748B] hover:text-[#0F172A] font-bold text-lg p-1"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4 bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
                <div>
                  <span className="text-[#64748B] block font-mono">EMAIL</span>
                  <a
                    href={`mailto:${selectedInquiry.email}`}
                    className="font-semibold text-[#2563EB] hover:underline"
                  >
                    {selectedInquiry.email}
                  </a>
                </div>
                <div>
                  <span className="text-[#64748B] block font-mono">COMPANY</span>
                  <span className="font-semibold text-[#0F172A]">
                    {selectedInquiry.company || "Not specified"}
                  </span>
                </div>
                <div>
                  <span className="text-[#64748B] block font-mono">SERVICE</span>
                  <span className="font-semibold text-[#0F172A]">
                    {selectedInquiry.service}
                  </span>
                </div>
                <div>
                  <span className="text-[#64748B] block font-mono">BUDGET</span>
                  <span className="font-semibold text-[#0F172A]">
                    {selectedInquiry.budget || "Not specified"}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-xs font-mono font-bold uppercase text-[#64748B] block mb-1">
                  Client Message
                </span>
                <div className="p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] text-sm text-[#334155] leading-relaxed whitespace-pre-wrap">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Status Updater */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-mono font-bold uppercase text-[#64748B] block">
                  Update Inquiry Status:
                </span>
                <div className="flex flex-wrap gap-2">
                  {["new", "in_review", "contacted", "archived"].map((st) => (
                    <button
                      key={st}
                      disabled={updating}
                      onClick={() => handleUpdateStatus(selectedInquiry._id, st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider capitalize ${
                        selectedInquiry.status === st
                          ? "bg-[#0F172A] text-white shadow-xs"
                          : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"
                      }`}
                    >
                      {st.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
              <a
                href={`mailto:${selectedInquiry.email}?subject=RE: Technical Inquiry [${selectedInquiry.referenceId}] — Wolvexis Technologies`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Direct Email</span>
              </a>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="px-4 py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
