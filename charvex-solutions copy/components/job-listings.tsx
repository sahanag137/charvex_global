"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, CheckCircle2, ExternalLink, MapPin, Briefcase, X, Send } from "lucide-react"
import { SectionContainer, SectionHeading, ScrollReveal } from "./ui-primitives"
import { careerRoles, companyInfo, internshipProgram, type JobRole } from "@/lib/company-data"

export function JobListings() {
  const [selectedRole, setSelectedRole] = useState<JobRole | null>(null)
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", portfolio: "", note: "" })
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRole) return
    setStatus("submitting")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          phone: formState.phone,
          company: formState.portfolio || "Career Applicant",
          service: `Career Application: ${selectedRole.title}`,
          message: `Role: ${selectedRole.title} (${selectedRole.department})\nPortfolio / LinkedIn: ${formState.portfolio || "Not provided"}\n\nNote:\n${formState.note}`,
        }),
      })

      if (!res.ok) throw new Error("Failed")
      setStatus("success")
      setFormState({ name: "", email: "", phone: "", portfolio: "", note: "" })
    } catch {
      setStatus("error")
    }
  }

  return (
    <>
      <SectionContainer bg="primary" id="open-roles">
        <div className="container-main">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Opportunities"
              title="Current team openings"
              subtitle={`Apply directly below or send your CV and portfolio to ${companyInfo.contact.hrEmail}.`}
            />
            <a
              href={`mailto:${companyInfo.contact.hrEmail}?subject=${encodeURIComponent("Application — Charvex Global LLP")}`}
              className="btn-secondary"
              data-cursor="link"
            >
              Email HR Directly
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {careerRoles.map((role, i) => (
              <ScrollReveal key={role.id} delay={i * 0.08}>
                <article className="card-premium p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="tech-tag-accent">{role.department}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#74716B]">
                        <Briefcase size={12} style={{ color: "#C87549" }} />
                        {role.type}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-2xl text-[#252421] mb-2">
                      {role.title}
                    </h3>

                    <div className="inline-flex items-center gap-1.5 text-xs text-[#74716B] mb-4">
                      <MapPin size={12} style={{ color: "#C87549" }} />
                      <span>{role.location}</span>
                    </div>

                    <p className="text-sm text-[#74716B] leading-relaxed mb-5">{role.summary}</p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {role.skills.map((skill) => (
                        <span key={skill} className="tech-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EDE8E0] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle")
                        setSelectedRole(role)
                      }}
                      className="btn-primary"
                      style={{ padding: "0.7rem 1.35rem", fontSize: "0.875rem" }}
                      data-cursor="button"
                    >
                      Apply for Role
                      <ArrowUpRight size={14} />
                    </button>

                    <a
                      href={`mailto:${companyInfo.contact.hrEmail}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                      className="text-xs font-heading font-semibold text-[#74716B] hover:text-[#C87549] transition-colors"
                      data-cursor="link"
                    >
                      Send via Email →
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* Internships & Courses Bridge */}
          <ScrollReveal>
            <div className="rounded-3xl bg-[#F2E5DB] border border-[#E3DED5] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="text-eyebrow">Charvex Ecosystem · Students &amp; Early Talent</div>
                <h3 className="text-section-heading text-[#252421]">
                  {internshipProgram.title}
                </h3>
                <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed">
                  {internshipProgram.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {internshipProgram.features.map((f) => (
                    <div key={f} className="flex items-start gap-2 text-xs sm:text-sm text-[#252421]">
                      <CheckCircle2 size={15} style={{ color: "#C87549", marginTop: "2px", flexShrink: 0 }} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <a
                  href={internshipProgram.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  data-cursor="button"
                >
                  Open Courses &amp; Internships Portal
                  <ExternalLink size={15} />
                </a>
                <Link href="/internships" className="btn-secondary" data-cursor="button">
                  Explore Internship Tracks
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </SectionContainer>

      {/* Role Application Modal */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(37, 36, 33, 0.55)", backdropFilter: "blur(6px)" }}
            onClick={() => setSelectedRole(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-[#FAF8F3] border border-[#E3DED5] rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="text-eyebrow mb-1">{selectedRole.department}</div>
                  <h3 className="font-heading font-bold text-2xl text-[#252421]">
                    Apply: {selectedRole.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  aria-label="Close application form"
                  className="w-9 h-9 rounded-full border border-[#E3DED5] bg-white flex items-center justify-center text-[#252421]"
                >
                  <X size={16} />
                </button>
              </div>

              {status === "success" ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 size={44} style={{ color: "#C87549", margin: "0 auto" }} />
                  <h4 className="font-heading font-bold text-xl text-[#252421]">
                    Application Received
                  </h4>
                  <p className="text-sm text-[#74716B]">
                    Thank you for applying for {selectedRole.title}. Our team reviews submissions via{" "}
                    <span className="font-medium text-[#252421]">{companyInfo.contact.hrEmail}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#252421] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DED5] bg-white text-sm text-[#252421]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#252421] mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DED5] bg-white text-sm text-[#252421]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#252421] mb-1.5">
                        Phone
                      </label>
                      <input
                        value={formState.phone}
                        onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                        placeholder="+91 ..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DED5] bg-white text-sm text-[#252421]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#252421] mb-1.5">
                      GitHub / LinkedIn / Portfolio URL
                    </label>
                    <input
                      value={formState.portfolio}
                      onChange={(e) => setFormState((s) => ({ ...s, portfolio: e.target.value }))}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DED5] bg-white text-sm text-[#252421]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#252421] mb-1.5">
                      Brief Introduction *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.note}
                      onChange={(e) => setFormState((s) => ({ ...s, note: e.target.value }))}
                      placeholder="Tell us about relevant projects or experience..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DED5] bg-white text-sm text-[#252421]"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-xs text-[#DC2626]">
                      Submission failed. Please email {companyInfo.contact.hrEmail} directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-primary w-full"
                    style={{ opacity: status === "submitting" ? 0.7 : 1 }}
                  >
                    {status === "submitting" ? "Submitting..." : "Submit Application"}
                    <Send size={14} />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
