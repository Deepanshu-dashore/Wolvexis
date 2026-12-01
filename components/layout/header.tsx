"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "motion/react"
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
  Truck,
  GraduationCap,
  Sparkles,
  ChevronRight,
} from "lucide-react"
import { Logo } from "@/components/ui/logo"

interface MobileSubItem {
  label: string
  href: string
  description?: string
  icon?: any
}

interface NavItem {
  label: string
  href: string
  hasDropdown?: boolean
  type?: "capabilities" | "solutions" | "company"
  subItems?: MobileSubItem[]
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Capabilities",
    href: "/what-we-do",
    hasDropdown: true,
    type: "capabilities",
    subItems: [
      { label: "Overview & All Disciplines", href: "/what-we-do", icon: Layers, description: "End-to-end engineering matrix" },
      { label: "Enterprise Software", href: "/what-we-do#enterprise-software", icon: Cpu, description: "High-concurrency ERP & POS" },
      { label: "Cloud & Backend Engineering", href: "/what-we-do#cloud-backend-engineering", icon: Cloud, description: "Resilient microservices & cloud" },
      { label: "Digital Product Engineering", href: "/what-we-do#digital-product-engineering", icon: Sparkles, description: "Modern SaaS & mobile apps" },
      { label: "Process Automation", href: "/what-we-do#business-process-automation", icon: Workflow, description: "Streamlined operational workflows" },
      { label: "Architecture Advisory", href: "/what-we-do#technology-consulting", icon: Shield, description: "Audits, blueprints & scaling" },
    ],
  },
  { label: "How We Work", href: "/how-we-work" },
  {
    label: "Projects",
    href: "/projects",
    subItems: [
      { label: "View All Projects", href: "/projects", icon: Layers, description: "Verified production case studies" },
      { label: "OmniRetail™ POS & Inventory", href: "/projects/omniretail-pos", icon: Cpu, description: "Multi-counter retail billing engine" },
      { label: "AeroLib™ Facility Suite", href: "/projects/aerolib-facility-suite", icon: Building2, description: "Campus resource scheduling system" },
      { label: "AgriDirect™ Commerce", href: "/projects/agridirect-commerce", icon: Truck, description: "Direct farm-to-table logistics" },
      { label: "HeritageConnect™ Archive", href: "/projects/heritageconnect-archive", icon: Sparkles, description: "High-density digital culture vault" },
    ],
  },
  { label: "Insights", href: "/insights" },
  {
    label: "Careers",
    href: "/careers",
    subItems: [
      { label: "Careers & Internships Hub", href: "/careers", icon: GraduationCap, description: "Explore mentorship tracks & open roles" },
      { label: "Apply for Track / Role", href: "/careers/apply", icon: Code2, description: "Submit resume & portfolio" },
      { label: "Track Application Status", href: "/careers/status", icon: Sparkles, description: "Check real-time application stage" },
    ],
  },
  {
    label: "Company",
    href: "/about",
    hasDropdown: true,
    type: "company",
    subItems: [
      { label: "About Wolvexis Technologies", href: "/about", icon: Building2, description: "Mission, vision & values" },
      { label: "Our Engineering Philosophy", href: "/how-we-work", icon: Code2, description: "Disciplined software craftsmanship" },
      { label: "Certificate Verification", href: "/verify-certificate", icon: Shield, description: "Official credential registry" },
      { label: "Contact & Bilateral NDA", href: "/contact", icon: ArrowUpRight, description: "Direct project consultation" },
    ],
  },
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

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false)
        setActiveDropdown(null)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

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
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isTransparent
            ? "bg-white/80 backdrop-blur-md border-b border-[#E5E7EB]/80 py-3 sm:py-3.5 shadow-2xs"
            : "bg-white/95 backdrop-blur-md shadow-xs border-b border-[#E5E7EB] py-3"
        }`}
      >
        <div className="site-container flex items-center justify-between gap-2">
          {/* Brand Logo - Sleek, balanced height matching modern references */}
          <Logo variant="dark" height={30} className="shrink-0" />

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

        {/* Mobile Sidebar Toggle Bar */}
        <div className="flex items-center gap-2 shrink-0 lg:hidden">
          <Link
            href="/contact"
            className="px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide rounded-full bg-[#5227FF] hover:bg-[#4318FF] text-white shadow-2xs transition-colors whitespace-nowrap"
          >
            Consult
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-[#F5F7FA] hover:bg-[#EBEEF3] border border-[#E5E7EB] text-[#17191B] hover:text-[#5227FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227FF] cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation sidebar" : "Open navigation sidebar"}
          >
            <div className="w-5 h-4 flex flex-col justify-between items-center relative">
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
                className="w-5 h-0.5 bg-current rounded-full block origin-center"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.16, ease: "easeInOut" }}
                className="w-5 h-0.5 bg-current rounded-full block"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
                className="w-5 h-0.5 bg-current rounded-full block origin-center"
              />
            </div>
          </button>
        </div>
      </div>
    </header>

    {/* Mobile Sidebar Drawer rendered outside <header> so fixed positioning covers full 100dvh viewport */}
    <AnimatePresence>
      {mobileMenuOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            key="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 bg-[#06080F]/60 backdrop-blur-xs z-[90] lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Animated Side Drawer */}
          <motion.aside
            key="mobile-nav-sidebar"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36, mass: 0.9 }}
            className="fixed top-0 right-0 h-[100dvh] w-[86vw] max-w-[360px] bg-white z-[100] shadow-2xl flex flex-col lg:hidden border-l border-[#E2E6EB] overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Sidebar"
          >
            {/* Sidebar Header */}
            <div className="shrink-0 flex items-center justify-between px-5 py-4 border-b border-[#F0F2F5] bg-white">
              <Logo variant="dark" height={26} />
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#F5F7FA] hover:bg-[#E2E6EB] text-[#17191B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227FF] cursor-pointer"
                aria-label="Close navigation sidebar"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Sidebar Scrollable Navigation List */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-5 py-4 space-y-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10.5px] font-mono tracking-widest uppercase text-[#5A626A] font-bold">
                  Menu Navigation
                </span>
                <span className="text-[10px] font-mono text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  ● Active
                </span>
              </div>

              <nav className="flex flex-col space-y-1.5" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item, idx) => {
                  const hasSubmenu = Boolean(item.subItems && item.subItems.length > 0)
                  const isExpanded = Boolean(mobileExpanded[item.label])
                  const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))

                  if (hasSubmenu) {
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 + idx * 0.035, duration: 0.24, ease: "easeOut" }}
                        className="border-b border-[#F0F2F5] pb-1.5 last:border-b-0"
                      >
                        <button
                          type="button"
                          onClick={() => toggleMobileSubmenu(item.label)}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[15px] font-semibold transition-colors cursor-pointer ${
                            isActive
                              ? "bg-[#5227FF]/10 text-[#5227FF]"
                              : "text-[#17191B] hover:bg-[#F5F7FA] hover:text-[#5227FF]"
                          }`}
                          aria-expanded={isExpanded}
                        >
                          <span>{item.label}</span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono font-medium text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded-full">
                              {item.subItems?.length}
                            </span>
                            <motion.span
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="inline-flex"
                            >
                              <ChevronDown
                                className={`w-4 h-4 ${
                                  isExpanded ? "text-[#5227FF]" : "text-[#94A3B8]"
                                }`}
                              />
                            </motion.span>
                          </div>
                        </button>

                        {/* Smooth Motion Accordion Submenu */}
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="mt-1.5 mx-1 p-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl space-y-1">
                                {item.subItems?.map((sub) => {
                                  const SubIcon = sub.icon || Sparkles
                                  const isSubActive = pathname === sub.href
                                  return (
                                    <Link
                                      key={sub.label}
                                      href={sub.href}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className={`flex items-start gap-2.5 p-2 rounded-xl transition-all ${
                                        isSubActive
                                          ? "bg-white text-[#5227FF] shadow-xs border border-[#5227FF]/20"
                                          : "hover:bg-white text-[#334155] hover:text-[#5227FF]"
                                      }`}
                                    >
                                      <div className="w-7 h-7 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center text-[#5227FF] shrink-0 mt-0.5 shadow-2xs">
                                        <SubIcon className="w-3.5 h-3.5" />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <span className="text-xs font-semibold block truncate leading-tight">
                                          {sub.label}
                                        </span>
                                        {sub.description && (
                                          <span className="text-[10.5px] text-[#64748B] block truncate mt-0.5">
                                            {sub.description}
                                          </span>
                                        )}
                                      </div>
                                    </Link>
                                  )
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )
                  }

                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + idx * 0.035, duration: 0.24, ease: "easeOut" }}
                      className="border-b border-[#F0F2F5] pb-1.5 last:border-b-0"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-[15px] font-semibold transition-colors ${
                          isActive
                            ? "bg-[#5227FF]/10 text-[#5227FF]"
                            : "text-[#17191B] hover:bg-[#F5F7FA] hover:text-[#5227FF]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>

              {/* Quick Help / Verification Section */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.25 }}
                className="pt-1"
              >
                <Link
                  href="/verify-certificate"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#0B1F44] text-white hover:bg-[#132D5E] transition-colors shadow-xs"
                >
                  <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-[#D4AF6A] shrink-0">
                    <Shield className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold block leading-tight">
                      Verify Credentials
                    </span>
                    <span className="text-[10px] text-white/70 block truncate">
                      Digital Certificate Registry &rarr;
                    </span>
                  </div>
                </Link>
              </motion.div>
            </div>

            {/* Sidebar Footer Actions */}
            <div className="shrink-0 p-4 sm:p-5 border-t border-[#E2E6EB] bg-[#FAFAFC] space-y-2.5">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-bold tracking-wider uppercase rounded-full shadow-md transition-all active:scale-[0.98]"
              >
                <span>Book Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B] pt-0.5 px-1">
                <span>WOLVEXIS ENTERPRISE</span>
                <span className="text-[#5227FF] font-medium">NDAs &bull; ISO ALIGNED</span>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
    </>
  )
}
export default Header
