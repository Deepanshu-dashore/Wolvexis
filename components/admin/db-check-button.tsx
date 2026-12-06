"use client"

import React, { useState } from "react"
import {
  Database,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  X,
  Layers,
  Server,
} from "lucide-react"

interface DbCheckResult {
  success: boolean
  isConnected: boolean
  isPlaceholder: boolean
  error?: string
  latencyMs?: number
  databaseName?: string | null
  checkedAt?: string
  collectionNames?: string[]
  collections?: {
    inquiries: number
    jobs: number
    applications: number
    mailLogs: number
    certificates: number
  } | null
  seedResult?: {
    success?: boolean
    message?: string
    count?: number
  }
}

interface DbCheckButtonProps {
  initialConnected?: boolean
  initialIsPlaceholder?: boolean
  variant?: "dashboard" | "navbar"
}

export function DbCheckButton({
  initialConnected = false,
  initialIsPlaceholder = false,
  variant = "dashboard",
}: DbCheckButtonProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [syncing, setSyncing] = useState(false)
  const [result, setResult] = useState<DbCheckResult | null>(null)

  const connected = result ? result.isConnected : initialConnected
  const isPlaceholder = result ? result.isPlaceholder : initialIsPlaceholder

  const runDbCheck = async () => {
    setModalOpen(true)
    setLoading(true)
    try {
      const res = await fetch("/api/admin/db-check", { cache: "no-store" })
      const data = await res.json()
      setResult(data)
    } catch (err: any) {
      setResult({
        success: false,
        isConnected: false,
        isPlaceholder: false,
        error: err?.message || "Network error checking database.",
      })
    } finally {
      setLoading(false)
    }
  }

  const runDbSyncAndSeed = async () => {
    setSyncing(true)
    try {
      const res = await fetch("/api/admin/db-check", { method: "POST" })
      const data = await res.json()
      setResult(data)
    } catch (err: any) {
      setResult({
        success: false,
        isConnected: false,
        isPlaceholder: false,
        error: err?.message || "Failed to sync collections.",
      })
    } finally {
      setSyncing(false)
    }
  }

  return (
    <>
      {variant === "navbar" ? (
        <button
          type="button"
          onClick={runDbCheck}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#334155] hover:text-[#0F172A] bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] rounded-full transition-colors cursor-pointer shadow-2xs"
          title="Check MongoDB Connection & Collections"
        >
          <Database className="w-3.5 h-3.5 text-[#635BFF]" />
          <span className="hidden sm:inline">DB Check</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={runDbCheck}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono font-semibold bg-[#F8FAFC] hover:bg-[#F1F5F9] border-[#E2E8F0] hover:border-[#CBD5E1] transition-colors cursor-pointer"
        >
          <Database className="w-4 h-4 text-[#2563EB]" />
          <span>
            {connected ? (
              <span className="text-emerald-700">MongoDB Atlas Connected</span>
            ) : isPlaceholder ? (
              <span className="text-amber-700">Fallback Store (Check .env)</span>
            ) : (
              <span className="text-slate-700">DB Check (Memory Mode)</span>
            )}
          </span>
          <span className="ml-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-white border border-[#E2E8F0] text-[#2563EB]">
            Check
          </span>
        </button>
      )}

      {/* Database Diagnostics Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 text-left"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-2xl border border-[#E2E8F0] text-[#0F172A]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center border border-[#BFDBFE]">
                  <Server className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#2563EB] block">
                    Live Diagnostics
                  </span>
                  <h2 className="text-lg font-bold font-heading text-[#0F172A]">
                    MongoDB Connection &amp; Sync
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F8FAFC] hover:bg-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                aria-label="Close DB Check Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            {loading ? (
              <div className="py-10 text-center space-y-3">
                <RefreshCw className="w-7 h-7 text-[#2563EB] animate-spin mx-auto" />
                <p className="text-xs font-mono text-[#64748B]">
                  Pinging MongoDB Atlas cluster &amp; inspecting schemas...
                </p>
              </div>
            ) : result ? (
              <div className="space-y-4">
                {/* Status Banner */}
                {result.isConnected ? (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs">
                      <p className="font-bold text-emerald-900">
                        MongoDB Connected ({result.databaseName})
                      </p>
                      <p className="text-emerald-700 font-mono text-[11px]">
                        Latency: {result.latencyMs ?? "-"}ms &bull; Persistence active
                      </p>
                    </div>
                  </div>
                ) : result.isPlaceholder ? (
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs">
                      <p className="font-bold text-amber-900">
                        Running in Temporary Memory Mode
                      </p>
                      <p className="text-amber-800 leading-relaxed">
                        {result.error ||
                          "Replace <db_username> / <db_password> placeholders in .env (and restart the server) to connect to MongoDB Atlas."}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs">
                      <p className="font-bold text-red-900">MongoDB Connection Failed</p>
                      <p className="text-red-700 font-mono text-[11px] break-all">
                        {result.error || "Unable to reach MongoDB cluster."}
                      </p>
                    </div>
                  </div>
                )}

                {/* Seed / Sync Notification */}
                {result.seedResult && (
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 font-medium">
                    Sync status: {result.seedResult.message || `Synced (${result.seedResult.count ?? 0} jobs)`}
                  </div>
                )}

                {/* Collections Breakdown */}
                {result.isConnected && result.collections && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-bold text-[#64748B]">
                      <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Collection Document Counts</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                      {Object.entries(result.collections).map(([name, count]) => (
                        <div
                          key={name}
                          className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between"
                        >
                          <span className="font-mono text-[#475569] capitalize">{name}</span>
                          <span className="font-bold font-mono text-[#0F172A] bg-white px-2 py-0.5 rounded border border-[#E2E8F0]">
                            {count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : null}

            {/* Footer Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={runDbSyncAndSeed}
                disabled={loading || syncing}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1F44] hover:bg-[#132D5E] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>{syncing ? "Syncing..." : "Sync Collections & Seed"}</span>
              </button>

              <button
                type="button"
                onClick={runDbCheck}
                disabled={loading || syncing}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                <span>Re-Check DB</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
