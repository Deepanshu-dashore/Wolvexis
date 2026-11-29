"use client"

import React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  ShieldCheck,
  LayoutDashboard,
  MessageSquare,
  Users,
  Briefcase,
  LogOut,
  ExternalLink,
} from "lucide-react"

export function AdminNavbar({ adminEmail }: { adminEmail?: string }) {
  const pathname = usePathname()
  const router = useRouter()

  if (pathname === "/admin/login") {
    return null
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" })
      router.push("/admin/login")
      router.refresh()
    } catch (e) {
      console.error("Logout failed:", e)
    }
  }

  const navLinks = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/messages", label: "Inquiries & Messages", icon: MessageSquare },
    { href: "/admin/applications", label: "Applications", icon: Users },
    { href: "/admin/jobs", label: "Manage Roles", icon: Briefcase },
  ]

  return (
    <header className="sticky top-0 z-50 bg-[#0B132B] border-b border-[#1E293B] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Portal Identity */}
          <div className="flex items-center gap-6">
            <Link href="/admin" className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#5227FF] flex items-center justify-center font-bold text-white text-sm">
                W
              </span>
              <div>
                <span className="font-heading font-bold text-sm tracking-tight text-white block">
                  Wolvexis Console
                </span>
                <span className="font-mono text-[10px] text-[#93C5FD] block">
                  Engineering Admin
                </span>
              </div>
            </Link>

            {/* Nav Tabs */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-[#5227FF] text-white shadow-xs"
                        : "text-[#94A3B8] hover:text-white hover:bg-[#1E293B]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* User Controls & Logout */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors font-mono"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <div className="h-4 w-px bg-[#1E293B] hidden sm:block" />

            <div className="text-right hidden sm:block">
              <p className="text-[11px] font-mono text-[#94A3B8]">{adminEmail || "admin@wolvexis.internal"}</p>
              <div className="flex items-center gap-1.5 justify-end">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono text-emerald-400">Authenticated</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300 text-xs font-mono font-medium border border-red-500/20 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
