import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Globe } from "lucide-react"
import { Logo } from "@/components/ui/logo"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0B1F44] text-white border-t border-[#132D5E] mt-auto">
      {/* Top Grid */}
      <div className="site-container py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <Logo variant="light" showTagline />
            <p className="text-white/80 text-sm leading-relaxed max-w-sm pt-2">
              An independent technology company delivering innovative software solutions, scalable systems,
              and professional development programs.
            </p>
            <div className="space-y-2 text-xs text-white/70 pt-2">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <a
                  href="mailto:contact@wolvexistechnologies.com"
                  className="hover:text-white transition-colors"
                >
                  contact@wolvexistechnologies.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>Enterprise Engineering Hub &amp; Digital Solutions</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>Innovation • Engineering • Growth</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-white/90">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-white/75 hover:text-[#D4AF6A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/what-we-do" className="text-white/75 hover:text-[#D4AF6A] transition-colors">
                  What We Do
                </Link>
              </li>
              <li>
                <Link href="/how-we-work" className="text-white/75 hover:text-[#D4AF6A] transition-colors">
                  How We Work
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-white/75 hover:text-[#D4AF6A] transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/75 hover:text-[#D4AF6A] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-white/90">Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/what-we-do#enterprise-software"
                  className="text-white/75 hover:text-[#D4AF6A] transition-colors"
                >
                  Enterprise Software
                </Link>
              </li>
              <li>
                <Link
                  href="/what-we-do#digital-product-engineering"
                  className="text-white/75 hover:text-[#D4AF6A] transition-colors"
                >
                  Product Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/what-we-do#web-app-development"
                  className="text-white/75 hover:text-[#D4AF6A] transition-colors"
                >
                  Web &amp; App Development
                </Link>
              </li>
              <li>
                <Link
                  href="/what-we-do#cloud-backend-engineering"
                  className="text-white/75 hover:text-[#D4AF6A] transition-colors"
                >
                  Cloud &amp; Backend
                </Link>
              </li>
              <li>
                <Link
                  href="/what-we-do#business-process-automation"
                  className="text-white/75 hover:text-[#D4AF6A] transition-colors"
                >
                  Process Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/what-we-do#technology-consulting"
                  className="text-white/75 hover:text-[#D4AF6A] transition-colors"
                >
                  Technology Consulting
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Sector */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-white/90">Resources &amp; Programs</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/industries" className="text-white/75 hover:text-[#D4AF6A] transition-colors">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-white/75 hover:text-[#D4AF6A] transition-colors">
                  Featured Case Studies
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-white/75 hover:text-[#D4AF6A] transition-colors">
                  Engineering Insights
                </Link>
              </li>
              <li>
                <Link href="/careers#internships" className="text-white/75 hover:text-[#D4AF6A] transition-colors">
                  Professional Development
                </Link>
              </li>
            </ul>

            <div className="pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#D4AF6A] hover:text-white transition-colors"
              >
                <span>Initiate a Project Discussion</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#132D5E] bg-[#06122B] py-6 text-xs text-white/60">
        <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {currentYear} Wolvexis Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-[#D4AF6A]">Engineering Tomorrow. Together.</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="text-white/60">Innovation • Engineering • Growth</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
