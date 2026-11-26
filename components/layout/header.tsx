"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { Logo } from "@/components/ui/logo"

const NAV_LINKS = [
  { label: "What We Do", href: "/what-we-do" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "About", href: "/about" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-[#E2E6EB] py-3.5"
          : "bg-white border-b border-[#E2E6EB]/60 py-4.5"
      }`}
    >
      <div className="site-container flex items-center justify-between">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[14px] font-medium tracking-tight transition-colors duration-200 py-1 ${
                  isActive ? "text-[#2563EB] font-semibold" : "text-[#17191B] hover:text-[#0B1F44]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#D4AF6A]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-white bg-[#0B1F44] hover:bg-[#132D5E] transition-colors rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/contact"
            className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider bg-[#0B1F44] text-white"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#17191B] hover:text-[#0B1F44] focus:outline-none"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[61px] bottom-0 bg-white z-50 border-t border-[#E2E6EB] overflow-y-auto px-6 py-8 flex flex-col justify-between">
          <div className="space-y-6">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#5A626A]">Navigation</p>
            <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-lg font-medium transition-colors flex items-center justify-between py-2 border-b border-[#E2E6EB]/60 ${
                      isActive ? "text-[#2563EB] font-semibold" : "text-[#17191B]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#5A626A]" />
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="pt-8 border-t border-[#E2E6EB]">
            <Link
              href="/contact"
              className="w-full flex items-center justify-center gap-2 py-3 px-6 text-sm font-semibold tracking-wider uppercase bg-[#0B1F44] text-white hover:bg-[#132D5E] transition-colors"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4 text-[#D4AF6A]" />
            </Link>
            <p className="mt-4 text-xs text-center text-[#5A626A]">
              Engineering Tomorrow. Together.
            </p>
          </div>
        </div>
      )}
    </header>
  )
}
