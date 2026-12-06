"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { DbCheckButton } from "@/components/admin/db-check-button"
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  Briefcase,
  Mail,
  LogOut,
  ExternalLink,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  ShieldCheck,
  Award,
  Sparkles,
} from "lucide-react"

interface AdminNavProps {
  authenticated: boolean
  email?: string
  children?: React.ReactNode
}

const GENERAL_LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Candidates", icon: Users },
  { href: "/admin/messages", label: "Messages", icon: MessageSquare },
  { href: "/admin/jobs", label: "Jobs & Tracks", icon: Briefcase },
  { href: "/admin/mail", label: "Compose Mail", icon: Mail },
] as const

const PORTAL_LINKS = [
  { href: "/verify-certificate", label: "Certificate Verify", icon: Award, external: true },
  { href: "/", label: "Public Website", icon: ExternalLink, external: true },
] as const

export function AdminNav({ authenticated, email, children }: AdminNavProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const [quickSearch, setQuickSearch] = useState("")

  useEffect(() => {
    setMobileDrawerOpen(false)
  }, [pathname])

  if (pathname === "/admin/login") {
    return <div className="min-h-screen bg-[#F7F8FC] text-[#0F172A] font-sans">{children}</div>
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

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = quickSearch.trim()
    if (!clean) {
      router.push("/admin/applications")
      return
    }
    router.push(`/admin/applications?search=${encodeURIComponent(clean)}`)
  }

  const initials = email
    ? email
        .split("@")[0]
        .slice(0, 2)
        .toUpperCase()
    : "WX"

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#0F172A] flex flex-col lg:flex-row font-sans">
      {/* ========================================================
          WHITE THEME LEFT SIDEBAR (Desktop lg+)
      ======================================================== */}
      <aside
        className={`hidden lg:flex lg:flex-col lg:sticky lg:top-0 lg:h-screen lg:shrink-0 bg-white border-r border-[#E6E8F0] transition-all duration-200 z-40 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Brand Row */}
        <div className="h-16 px-4 border-b border-[#EEF0F6] flex items-center justify-between gap-2">
          <Link
            href="/admin"
            className={`flex items-center gap-2.5 min-w-0 ${collapsed ? "justify-center w-full" : ""}`}
            title="Wolvexis Admin Console"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] text-white flex items-center justify-center font-bold font-mono text-sm shadow-xs shrink-0">
              W
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <span className="font-bold text-sm text-[#0F172A] tracking-tight block truncate">
                  Wolvexis <span className="text-[#635BFF]">UI</span>
                </span>
                <span className="text-[10px] text-[#64748B] font-medium block truncate">
                  Operations Console
                </span>
              </div>
            )}
          </Link>

          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer shrink-0"
              title="Collapse Sidebar"
              aria-label="Collapse Sidebar"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Expand Toggle when Collapsed */}
        {collapsed && (
          <div className="px-3 pt-3 flex justify-center">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="w-full py-2 rounded-xl text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] flex items-center justify-center transition-colors cursor-pointer"
              title="Expand Sidebar"
              aria-label="Expand Sidebar"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Categorized Navigation */}
        {authenticated ? (
          <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
            {/* GENERAL */}
            <div className="space-y-1">
              {!collapsed && (
                <p className="px-3 pb-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-[#94A3B8]">
                  General
                </p>
              )}
              {GENERAL_LINKS.map((link) => {
                const Icon = link.icon
                const active = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    title={collapsed ? link.label : undefined}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      collapsed ? "justify-center" : ""
                    } ${
                      active
                        ? "bg-[#F3F1FF] text-[#4F46E5] border border-[#E4DDFF] shadow-2xs"
                        : "text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] border border-transparent"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? "text-[#635BFF]" : "text-[#94A3B8]"
                      }`}
                    />
                    {!collapsed && <span className="truncate">{link.label}</span>}
                  </Link>
                )
              })}
            </div>

            {/* MORE / PORTALS */}
            <div className="space-y-1">
              {!collapsed && (
                <p className="px-3 pb-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-[#94A3B8]">
                  Portals
                </p>
              )}
              {PORTAL_LINKS.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    title={collapsed ? link.label : undefined}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors ${
                      collapsed ? "justify-center" : ""
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0 text-[#94A3B8]" />
                    {!collapsed && <span className="truncate">{link.label}</span>}
                  </Link>
                )
              })}
            </div>
          </nav>
        ) : (
          <div className="flex-1 px-3 py-6">
            <Link
              href="/admin/login"
              className="flex items-center justify-center w-full px-3 py-2.5 bg-[#635BFF] text-white text-xs font-bold rounded-xl shadow-xs"
            >
              {!collapsed && <span>Sign In</span>}
            </Link>
          </div>
        )}

        {/* Sidebar Bottom Card */}
        <div className="p-3 border-t border-[#EEF0F6] space-y-2.5 bg-[#FAFBFD]">
          {authenticated && !collapsed && email && (
            <div className="p-3 rounded-2xl bg-gradient-to-br from-[#F5F3FF] to-[#EEF2FF] border border-[#E4DDFF] space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase text-[#5B21B6]">
                <Sparkles className="w-3 h-3 text-[#7C3AED]" />
                <span>Verified Admin</span>
              </div>
              <p className="text-[11px] font-mono text-[#334155] truncate">{email}</p>
            </div>
          )}

          {authenticated && (
            <button
              type="button"
              onClick={handleLogout}
              title={collapsed ? "Sign Out" : undefined}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-white hover:bg-red-50 text-[#475569] hover:text-red-600 border border-[#E2E8F0] hover:border-red-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              {!collapsed && <span>Sign Out</span>}
            </button>
          )}
        </div>
      </aside>

      {/* ========================================================
          RIGHT MAIN WORKSPACE (Top Search Bar + Page Body)
      ======================================================== */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* White Top Utility Bar */}
        <header className="h-16 bg-white/95 backdrop-blur border-b border-[#E6E8F0] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {authenticated && (
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] cursor-pointer"
                aria-label="Open Admin Navigation"
              >
                <Menu className="w-4 h-4" />
              </button>
            )}

            <Link href="/admin" className="lg:hidden flex items-center gap-2 shrink-0">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] text-white flex items-center justify-center font-bold font-mono text-xs">
                W
              </div>
              <span className="font-bold text-sm text-[#0F172A]">Wolvexis</span>
            </Link>

            {authenticated && (
              <form
                onSubmit={handleQuickSearch}
                className="hidden sm:flex items-center flex-1 max-w-md relative"
              >
                <input
                  type="text"
                  value={quickSearch}
                  onChange={(e) => setQuickSearch(e.target.value)}
                  placeholder="Search candidates, ref ID, or track..."
                  className="w-full pl-4 pr-10 py-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-full text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#635BFF]/25 focus:border-[#635BFF]"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 w-7 h-7 rounded-full bg-white border border-[#E2E8F0] hover:bg-[#F3F1FF] text-[#64748B] hover:text-[#4F46E5] flex items-center justify-center cursor-pointer transition-colors"
                  title="Search Candidates"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {authenticated && (
              <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-medium text-[#475569]">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Wolvexis Cloud</span>
              </span>
            )}

            {authenticated && <DbCheckButton variant="navbar" />}

            {authenticated ? (
              <div
                className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0]"
                title={email || "Authenticated Admin"}
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] text-white text-[11px] font-mono font-bold flex items-center justify-center">
                  {initials}
                </div>
                <span className="hidden xl:inline text-xs font-medium text-[#334155] max-w-[140px] truncate">
                  {email || "Admin"}
                </span>
              </div>
            ) : (
              <Link
                href="/admin/login"
                className="px-4 py-1.5 bg-[#635BFF] text-white text-xs font-bold rounded-full shadow-xs"
              >
                Sign In
              </Link>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>

      {/* ========================================================
          MOBILE / TABLET SLIDE-OVER WHITE SIDEBAR DRAWER
      ======================================================== */}
      {authenticated && mobileDrawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] bg-white text-[#0F172A] h-full flex flex-col border-r border-[#E6E8F0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-4 border-b border-[#EEF0F6] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] text-white flex items-center justify-center font-bold font-mono text-xs">
                  W
                </div>
                <div>
                  <span className="font-bold text-sm block leading-none">
                    Wolvexis <span className="text-[#635BFF]">UI</span>
                  </span>
                  <span className="text-[10px] text-[#64748B]">Operations Console</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] cursor-pointer"
                aria-label="Close Navigation Drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
              <div className="space-y-1">
                <p className="px-3 pb-1 text-[10px] font-mono font-bold uppercase tracking-widest text-[#94A3B8]">
                  General
                </p>
                {GENERAL_LINKS.map((link) => {
                  const Icon = link.icon
                  const active = pathname === link.href
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                        active
                          ? "bg-[#F3F1FF] text-[#4F46E5] border border-[#E4DDFF]"
                          : "text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#635BFF]" : "text-[#94A3B8]"}`} />
                      <span>{link.label}</span>
                    </Link>
                  )
                })}
              </div>

              <div className="space-y-1">
                <p className="px-3 pb-1 text-[10px] font-mono font-bold uppercase tracking-widest text-[#94A3B8]">
                  Portals
                </p>
                {PORTAL_LINKS.map((link) => {
                  const Icon = link.icon
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC]"
                    >
                      <Icon className="w-4 h-4 shrink-0 text-[#94A3B8]" />
                      <span>{link.label}</span>
                    </Link>
                  )
                })}
              </div>
            </nav>

            <div className="p-3 border-t border-[#EEF0F6] space-y-2.5 bg-[#FAFBFD]">
              {email && (
                <div className="px-3 py-2 rounded-xl bg-[#F5F3FF] border border-[#E4DDFF] flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#635BFF] shrink-0" />
                  <span className="text-[11px] font-mono text-[#334155] truncate">{email}</span>
                </div>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-white hover:bg-red-50 text-[#475569] hover:text-red-600 border border-[#E2E8F0] text-xs font-semibold rounded-xl cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
