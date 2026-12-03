"use client"

import React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { DbCheckButton } from "@/components/admin/db-check-button"
import {
  ShieldCheck,
  LayoutDashboard,
  MessageSquare,
  Users,
  Briefcase,
  Mail,
  LogOut,
  ExternalLink,
} from "lucide-react"

interface AdminNavProps {
  authenticated: boolean
  email?: string
}

export function AdminNav({ authenticated, email }: AdminNavProps) {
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
      console.error("Logout error", e)
    }
  }

  const navLinks = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/messages", label: "Inquiries & Messages", icon: MessageSquare },
    { href: "/admin/applications", label: "Candidate Applications", icon: Users },
    { href: "/admin/jobs", label: "Jobs & Internships", icon: Briefcase },
    { href: "/admin/mail", label: "Compose Mail", icon: Mail },
  ]

  return (
    <header className="bg-[#0B1F44] text-white border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Monogram */}
          <div className="flex items-center gap-6">
            <Link href="/admin" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#5227FF] flex items-center justify-center font-bold font-mono text-sm shadow-md">
                W
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight block">
                  Wolvexis <span className="text-[#D4AF6A]">Console</span>
                </span>
                <span className="text-[10px] text-white/50 font-mono tracking-wider block">
                  ADMIN HUB
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            {authenticated && (
              <nav className="hidden md:flex items-center gap-1 pl-4 border-l border-white/15">
                {navLinks.map((link) => {
                  const Icon = link.icon
                  const active = pathname === link.href
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        active
                          ? "bg-white/15 text-white shadow-xs"
                          : "text-white/70 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{link.label}</span>
                    </Link>
                  )
                })}
              </nav>
            )}
          </div>

          {/* Right Action Items */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {authenticated && <DbCheckButton variant="navbar" />}
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-white/70 hover:text-white transition-colors border border-white/10 rounded-lg hover:bg-white/5"
            >
              <span>View Public Site</span>
              <ExternalLink className="w-3 h-3 text-[#D4AF6A]" />
            </Link>

            {authenticated ? (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            ) : (
              <Link
                href="/admin/login"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#5227FF] text-white text-xs font-bold rounded-lg shadow-sm"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Horizontal Navigation Strip */}
      {authenticated && (
        <div className="md:hidden border-t border-white/10 bg-[#06122B] px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {navLinks.map((link) => {
            const Icon = link.icon
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? "bg-[#5227FF] text-white shadow-xs"
                    : "text-white/70 hover:text-white bg-white/5"
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{link.label}</span>
              </Link>
            )
          })}
        </div>
      )}
    </header>
  )
}
