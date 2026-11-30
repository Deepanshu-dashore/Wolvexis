"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Cpu,
  Layers,
  Shield,
  Cloud,
  Code2,
  Workflow,
  Building2,
  HeartPulse,
  Truck,
  Zap,
  ShoppingBag,
  GraduationCap,
  Sparkles
} from "lucide-react"
import { Logo } from "@/components/ui/logo"

interface NavItem {
  label: string
  href: string
  hasDropdown?: boolean
  type?: "capabilities" | "solutions" | "company"
}

const NAV_ITEMS: NavItem[] = [
  { label: "Capabilities", href: "/what-we-do", hasDropdown: true, type: "capabilities" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Company", href: "/about", hasDropdown: true, type: "company" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({})
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const pathname = usePathname()

  const isHome = pathname === "/"
  const isTransparent = isHome && !isScrolled

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  const handleMouseEnter = (type: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current)
    setActiveDropdown(type)
  }

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null)
    }, 180)
  }

  const toggleMobileSubmenu = (key: string) => {
    setMobileExpanded((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isTransparent
          ? "bg-white/80 backdrop-blur-md border-b border-[#E5E7EB]/80 py-3 sm:py-3.5 shadow-2xs"
          : "bg-white/95 backdrop-blur-md shadow-xs border-b border-[#E5E7EB] py-3"
      }`}
    >
      <div className="site-container flex items-center justify-between">
        {/* Brand Logo - Sleek, balanced height matching modern references */}
        <Logo variant="dark" height={32} />

        {/* Desktop Navigation Links with Clean Typography & Subtle Pills */}
        <nav
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 relative"
          aria-label="Main navigation"
          onMouseLeave={handleMouseLeave}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
            const isDropdownOpen = activeDropdown === item.type

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.hasDropdown && item.type && handleMouseEnter(item.type)}
              >
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-[13.5px] font-medium tracking-tight rounded-full transition-all duration-150 cursor-pointer ${
                    isDropdownOpen || isActive
                      ? "bg-black/[0.06] text-[#0A0D14] font-semibold"
                      : "text-[#111827]/75 hover:text-[#0A0D14] hover:bg-black/[0.04]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${
                        isDropdownOpen ? "rotate-180 text-[#5227FF]" : "text-[#6B7280] opacity-80"
                      }`}
                    />
                  )}
                </Link>

                {/* Dropdown 1: CAPABILITIES (Mega Menu) */}
                {item.type === "capabilities" && isDropdownOpen && (
                  <div
                    onMouseEnter={() => handleMouseEnter("capabilities")}
                    onMouseLeave={handleMouseLeave}
                    className="absolute top-full left-0 mt-2 w-[540px] bg-white text-[#17191B] rounded-2xl shadow-2xl border border-[#E2E6EB] p-6 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                    style={{
                      boxShadow: "0 20px 45px -10px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04)",
                    }}
                  >
                    <div className="grid grid-cols-2 gap-6">
                      {/* Left: Core Capabilities */}
                      <div className="space-y-3">
                        <span className="text-[11px] font-mono tracking-widest uppercase text-[#5A626A] font-semibold block pb-1 border-b border-[#F0F2F5]">
                          Engineering Disciplines
                        </span>
                        <div className="space-y-1.5">
                          <Link
                            href="/what-we-do#enterprise-software"
                            className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#F5F7FA] transition-colors group"
                          >
                            <Cpu className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-xs font-semibold text-[#17191B] group-hover:text-[#2563EB] block">
                                Enterprise Software
                              </span>
                              <span className="text-[11px] text-[#5A626A] line-clamp-1">
                                High-scale ERP &amp; core engines
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/what-we-do#cloud-backend-engineering"
                            className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#F5F7FA] transition-colors group"
                          >
                            <Cloud className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-xs font-semibold text-[#17191B] group-hover:text-[#2563EB] block">
                                Cloud &amp; Microservices
                              </span>
                              <span className="text-[11px] text-[#5A626A] line-clamp-1">
                                Kubernetes, AWS &amp; resilient mesh
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/what-we-do#digital-product-engineering"
                            className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#F5F7FA] transition-colors group"
                          >
                            <Layers className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-xs font-semibold text-[#17191B] group-hover:text-[#2563EB] block">
                                Digital Products
                              </span>
                              <span className="text-[11px] text-[#5A626A] line-clamp-1">
                                High-performance web applications
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/what-we-do#business-process-automation"
                            className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#F5F7FA] transition-colors group"
                          >
                            <Workflow className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-xs font-semibold text-[#17191B] group-hover:text-[#2563EB] block">
                                Process Automation
                              </span>
                              <span className="text-[11px] text-[#5A626A] line-clamp-1">
                                Automated transactional pipelines
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Right: Technical Deliverables */}
                      <div className="space-y-3">
                        <span className="text-[11px] font-mono tracking-widest uppercase text-[#5A626A] font-semibold block pb-1 border-b border-[#F0F2F5]">
                          Delivery Formats
                        </span>
                        <div className="space-y-1.5">
                          <Link
                            href="/what-we-do#technology-consulting"
                            className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#F5F7FA] transition-colors group"
                          >
                            <Shield className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-xs font-semibold text-[#17191B] group-hover:text-[#0B1F44] block">
                                Architecture Audits
                              </span>
                              <span className="text-[11px] text-[#5A626A] line-clamp-1">
                                Scalability &amp; security review
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/contact"
                            className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#F5F7FA] transition-colors group"
                          >
                            <Code2 className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-xs font-semibold text-[#17191B] group-hover:text-[#0B1F44] block">
                                Dedicated Pods
                              </span>
                              <span className="text-[11px] text-[#5A626A] line-clamp-1">
                                Autonomous engineering squads
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/what-we-do"
                            className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#F5F7FA] transition-colors group"
                          >
                            <Sparkles className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-xs font-semibold text-[#17191B] group-hover:text-[#0B1F44] block">
                                Discovery Sprints
                              </span>
                              <span className="text-[11px] text-[#5A626A] line-clamp-1">
                                Fixed-scope prototyping &amp; PoC
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="mt-4 pt-3 border-t border-[#F0F2F5] flex items-center justify-between text-xs">
                      <span className="text-[#5A626A]">Explore complete capability matrix</span>
                      <Link
                        href="/what-we-do"
                        className="font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                      >
                        <span>View All Capabilities</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}

                {/* Dropdown 2: COMPANY */}
                {item.type === "company" && isDropdownOpen && (
                  <div
                    onMouseEnter={() => handleMouseEnter("company")}
                    onMouseLeave={handleMouseLeave}
                    className="absolute top-full right-0 lg:right-auto lg:left-0 xl:-left-12 mt-2 w-64 bg-white text-[#17191B] rounded-2xl shadow-2xl border border-[#E2E6EB] p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                    style={{
                      boxShadow: "0 20px 45px -10px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04)",
                    }}
                  >
                    <div className="space-y-1 text-xs">
                      <Link
                        href="/about"
                        className="block px-3 py-2 rounded-lg hover:bg-[#F5F7FA] text-[#17191B] hover:text-[#2563EB] transition-colors font-medium"
                      >
                        About Wolvexis
                      </Link>
                      <Link
                        href="/how-we-work"
                        className="block px-3 py-2 rounded-lg hover:bg-[#F5F7FA] text-[#17191B] hover:text-[#2563EB] transition-colors font-medium"
                      >
                        Our Engineering Philosophy
                      </Link>
                      <Link
                        href="/careers"
                        className="block px-3 py-2 rounded-lg hover:bg-[#F5F7FA] text-[#17191B] hover:text-[#2563EB] transition-colors font-medium"
                      >
                        Careers &amp; Mentorship
                      </Link>
                      <Link
                        href="/contact"
                        className="block px-3 py-2 rounded-lg hover:bg-[#F5F7FA] text-[#17191B] hover:text-[#2563EB] transition-colors font-medium"
                      >
                        Contact &amp; NDA Execution
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Right CTA Actions — matching reference image style */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-2.5">
          <Link
            href="/contact"
            className="px-3 xl:px-3.5 py-1.5 text-xs xl:text-[13px] font-medium text-[#111827]/75 hover:text-[#0A0D14] hover:bg-black/[0.04] transition-colors rounded-full"
          >
            Advisory
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 xl:px-4.5 py-2 text-xs xl:text-[13px] font-medium transition-all rounded-full shadow-xs bg-[#5227FF] hover:bg-[#4318FF] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227FF]"
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/contact"
            className="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full bg-[#5227FF] text-white"
          >
            Consult
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 focus:outline-none transition-colors text-[#17191B] hover:text-[#5227FF]"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[57px] sm:top-[61px] bottom-0 bg-white z-50 border-t border-[#E2E6EB] overflow-y-auto px-5 sm:px-6 py-6 flex flex-col justify-between shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="space-y-4">
            <p className="text-[11px] font-mono tracking-widest uppercase text-[#5A626A] font-semibold">
              Navigation
            </p>
            <nav className="flex flex-col space-y-1.5" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                const isExpanded = !!mobileExpanded[item.label]

                if (item.hasDropdown) {
                  return (
                    <div key={item.label} className="border-b border-[#F0F2F5] pb-2">
                      <button
                        type="button"
                        onClick={() => toggleMobileSubmenu(item.label)}
                        className="w-full flex items-center justify-between py-2 text-base font-medium text-[#17191B]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-[#2563EB]" : "text-[#5A626A]"
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="pl-4 pt-1 pb-2 space-y-2 text-sm text-[#5A626A]">
                          <Link
                            href={item.href}
                            className="block py-1 hover:text-[#2563EB] font-medium text-[#17191B]"
                          >
                            Overview &rarr;
                          </Link>
                          {item.type === "capabilities" && (
                            <>
                              <Link href="/what-we-do#enterprise-software" className="block py-1 hover:text-[#2563EB]">
                                Enterprise Software
                              </Link>
                              <Link href="/what-we-do#cloud-backend-engineering" className="block py-1 hover:text-[#2563EB]">
                                Cloud &amp; Microservices
                              </Link>
                              <Link href="/what-we-do#digital-product-engineering" className="block py-1 hover:text-[#2563EB]">
                                Digital Products
                              </Link>
                            </>
                          )}
                          {item.type === "company" && (
                            <>
                              <Link href="/about" className="block py-1 hover:text-[#2563EB]">
                                About Wolvexis
                              </Link>
                              <Link href="/careers" className="block py-1 hover:text-[#2563EB]">
                                Careers &amp; Mentorship
                              </Link>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  )
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="py-2 text-base font-medium text-[#17191B] hover:text-[#2563EB] border-b border-[#F0F2F5]"
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#E2E6EB] space-y-3">
            <Link
              href="/contact"
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#2563EB] text-white text-xs font-bold tracking-wider uppercase rounded-full"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
export default Header
