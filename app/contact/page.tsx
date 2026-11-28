"use client"

import { useState } from "react"
import { Mail, MapPin, Globe, CheckCircle2, AlertCircle, Loader2, Sparkles, Shield } from "lucide-react"
import Lanyard from "@/components/ui/lanyard"
import { BorderGlow } from "@/components/ui/border-glow"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Enterprise Software Development",
    budget: "",
    message: "",
  })

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [referenceId, setReferenceId] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setErrorMessage("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit inquiry.")
      }

      setStatus("success")
      setReferenceId(data.referenceId || "WVX-CONFIRMED")
    } catch (err: unknown) {
      setStatus("error")
      setErrorMessage(err instanceof Error ? err.message : "An unexpected error occurred.")
    }
  }

  return (
    <div className="flex flex-col">
      {/* Editorial Hero */}
      <section className="bg-[#0B1F44] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="site-container relative z-10">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase font-mono tracking-widest text-[#D4AF6A]">
              Start a Conversation
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight leading-tight">
              Have a challenge worth solving?
            </h1>
            <p className="text-white/85 text-lg sm:text-xl font-light leading-relaxed">
              Let&apos;s discuss how thoughtful engineering, scalable systems, and practical technology can move your business forward.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Contact Form */}
            <div className="lg:col-span-7 bg-[#F5F7FA] border border-[#E2E6EB] p-8 sm:p-12">
              <div className="mb-8 space-y-2">
                <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[#17191B]">
                  Project Inquiry &amp; Consultation
                </h2>
                <p className="text-xs text-[#5A626A]">
                  Complete the form below to connect directly with our engineering and architecture team.
                </p>
              </div>

              {status === "success" ? (
                <div className="bg-white border-2 border-[#0B1F44] p-8 space-y-4">
                  <div className="flex items-center gap-3 text-[#0B1F44]">
                    <CheckCircle2 className="w-6 h-6 text-[#2563EB]" />
                    <h3 className="text-xl font-heading font-semibold">Inquiry Received</h3>
                  </div>
                  <p className="text-sm text-[#5A626A] leading-relaxed">
                    Thank you, <strong className="text-[#17191B]">{formData.name}</strong>. Your inquiry has been registered under reference code:
                  </p>
                  <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-3 text-xs font-mono text-[#0B1F44] tracking-wider font-bold">
                    {referenceId}
                  </div>
                  <p className="text-xs text-[#5A626A]">
                    Our technical practice lead will review your requirements and reach out to your work email (<strong>{formData.email}</strong>) within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle")
                      setFormData({
                        name: "",
                        email: "",
                        company: "",
                        service: "Enterprise Software Development",
                        budget: "",
                        message: "",
                      })
                    }}
                    className="mt-4 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0B1F44] border border-[#0B1F44] hover:bg-[#0B1F44] hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {status === "error" && (
                    <div className="bg-[#FDF1F4] border border-[#EF476F]/40 p-4 flex items-start gap-3 text-xs text-[#EF476F]">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                        Your Name <span className="text-[#EF476F]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Eleanor Vance"
                        className="w-full bg-white border border-[#E2E6EB] px-4 py-3 text-sm text-[#17191B] focus:border-[#2563EB] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                        Work Email <span className="text-[#EF476F]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. eleanor@company.com"
                        className="w-full bg-white border border-[#E2E6EB] px-4 py-3 text-sm text-[#17191B] focus:border-[#2563EB] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label htmlFor="company" className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                        Organization / Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Acme Enterprises"
                        className="w-full bg-white border border-[#E2E6EB] px-4 py-3 text-sm text-[#17191B] focus:border-[#2563EB] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="service" className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                        Primary Capability Needed
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-white border border-[#E2E6EB] px-4 py-3 text-sm text-[#17191B] focus:border-[#2563EB] focus:outline-none transition-colors"
                      >
                        <option>Enterprise Software Development</option>
                        <option>Digital Product Engineering</option>
                        <option>Web &amp; Application Development</option>
                        <option>Cloud &amp; Backend Engineering</option>
                        <option>Business Process Automation</option>
                        <option>Technology Consulting &amp; Advisory</option>
                        <option>Professional Development &amp; Training</option>
                        <option>Other / General Partnership</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="budget" className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                      Estimated Project Scope / Budget (Optional)
                    </label>
                    <input
                      type="text"
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      placeholder="e.g. Initial Discovery Phase / Tier 1 Deployment"
                      className="w-full bg-white border border-[#E2E6EB] px-4 py-3 text-sm text-[#17191B] focus:border-[#2563EB] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                      Project Overview &amp; Requirements <span className="text-[#EF476F]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your current system challenges, architectural objectives, and timeline expectations..."
                      className="w-full bg-white border border-[#E2E6EB] px-4 py-3 text-sm text-[#17191B] focus:border-[#2563EB] focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full sm:w-auto px-8 py-4 bg-[#EF476F] hover:bg-[#E3355F] text-white text-xs font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <span>Submit Inquiry</span>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: 3D Interactive Lanyard Access Pass */}
            <div className="lg:col-span-5 flex flex-col justify-start">
              <div className="bg-[#0B1F44] border border-[#132D5E] p-6 flex flex-col justify-between relative overflow-hidden h-[540px] shadow-sm">
                <div className="w-full flex items-center justify-between text-xs font-mono text-[#D4AF6A] pb-3 border-b border-white/10 z-10">
                  <span className="tracking-wider uppercase font-semibold">Wolvexis Secure Pass</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ENG-LEAD
                  </span>
                </div>

                {/* 3D Lanyard Interactive Canvas */}
                <div className="w-full flex-1 relative flex items-center justify-center">
                  <Lanyard
                    frontImage="/logo/03_reversed_horizontal_dark_background.png"
                    backImage="/logo/05_monochrome_white_transparent.png"
                    cardColor="#0B1F44"
                    finish="holographic"
                    metal="gold"
                    strapColor="#06122B"
                    orientation="portrait"
                    size={0.62}
                    interactive={true}
                    gravity={0.9}
                    elasticity={0.4}
                    damping={0.45}
                  />
                </div>

                <div className="w-full pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/60 z-10">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" />
                    <span>DRAG TO ROTATE • TAP TO FLIP</span>
                  </span>
                  <span className="text-[#D4AF6A] font-semibold">3D INTERACTIVE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Relocated Direct Inquiries & Engagement Protocol with BorderGlow */}
          <div className="mt-16">
            <BorderGlow
              glowColor="40 80 80"
              backgroundColor="#0B1F44"
              borderRadius={16}
              glowRadius={36}
              glowIntensity={1.2}
              colors={['#D4AF6A', '#2563EB', '#EF476F']}
              animated={true}
              className="w-full"
            >
              <div className="p-8 sm:p-12 text-white space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <span className="text-xs font-mono text-[#D4AF6A] uppercase tracking-widest font-semibold block mb-1">
                      Direct Inquiries &amp; Engagement Protocol
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-white">
                      Engineering Hub &amp; Architecture Advisory
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-2 bg-white/10 border border-white/15 text-xs font-mono text-[#D4AF6A]">
                    <span className="w-2 h-2 rounded-full bg-[#D4AF6A] animate-pulse" />
                    <span>Guaranteed Response &lt; 24h</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-white/90">
                  <div className="space-y-2 p-5 bg-white/5 border border-white/10 rounded-xs">
                    <div className="flex items-center gap-2.5 text-[#D4AF6A] font-semibold text-sm">
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>General &amp; Technical RFQs</span>
                    </div>
                    <a href="mailto:contact@wolvexistechnologies.com" className="text-white hover:text-[#D4AF6A] underline block text-sm pt-1 break-all">
                      contact@wolvexistechnologies.com
                    </a>
                    <p className="text-white/60 text-[11px] pt-1 leading-normal font-light">
                      Submit project requirements, architecture RFQs, or tender documents directly to our engineering practice.
                    </p>
                  </div>

                  <div className="space-y-2 p-5 bg-white/5 border border-white/10 rounded-xs">
                    <div className="flex items-center gap-2.5 text-[#D4AF6A] font-semibold text-sm">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>Engineering Offices</span>
                    </div>
                    <p className="text-white text-sm pt-1 font-medium">
                      Wolvexis Technologies Enterprise Practice
                    </p>
                    <p className="text-white/60 text-[11px] pt-1 leading-normal font-light">
                      Available for hybrid architecture sprints, onsite discovery workshops, and technical reviews.
                    </p>
                  </div>

                  <div className="space-y-2 p-5 bg-white/5 border border-white/10 rounded-xs">
                    <div className="flex items-center gap-2.5 text-[#D4AF6A] font-semibold text-sm">
                      <Shield className="w-4 h-4 shrink-0" />
                      <span>Mutual Confidentiality (NDA)</span>
                    </div>
                    <p className="text-white text-sm pt-1 font-medium">
                      Pre-Discussion Execution
                    </p>
                    <p className="text-white/60 text-[11px] pt-1 leading-normal font-light">
                      We execute bilateral non-disclosure agreements prior to reviewing proprietary source repositories or client data.
                    </p>
                  </div>
                </div>
              </div>
            </BorderGlow>
          </div>
        </div>
      </section>
    </div>
  )
}
