"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Send,
  X,
} from "lucide-react"
import { brandAssets, careersContent } from "@/lib/charvex-source"
import { Reveal, SectionIntro } from "./motion-primitives"

export function CareersShowcase() {
  const [activeTab, setActiveTab] = useState<"jobs" | "internships">("jobs")
  const [modalRole, setModalRole] = useState<string | null>(null)
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    currentRole: "",
    totalExperience: "",
    relevantExperience: "",
    primarySkills: "",
    techStack: "",
    portfolioUrl: "",
    noticePeriod: "",
    currentLocation: "",
  })

  const openModal = (roleName: string) => {
    setStatus("idle")
    setModalRole(roleName)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!modalRole) return
    setStatus("submitting")

    const summaryMessage = [
      `Position: ${modalRole}`,
      `Current Role / Status: ${form.currentRole || "N/A"}`,
      `Total Experience: ${form.totalExperience || "0"} Years | Relevant Experience: ${form.relevantExperience || "0"} Years`,
      `Primary Skills: ${form.primarySkills || "N/A"}`,
      `Tech Stack / Tools: ${form.techStack || "N/A"}`,
      `Portfolio / LinkedIn / GitHub: ${form.portfolioUrl || "N/A"}`,
      `Notice Period: ${form.noticePeriod || "N/A"} | Location: ${form.currentLocation || "N/A"}`,
    ].join("\n")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          phone: form.phone,
          company: `Application: ${modalRole}`,
          service: modalRole,
          message: summaryMessage,
        }),
      })
      if (!res.ok) throw new Error("Request failed")
      setStatus("success")
      setForm({
        fullName: "",
        email: "",
        phone: "",
        currentRole: "",
        totalExperience: "",
        relevantExperience: "",
        primarySkills: "",
        techStack: "",
        portfolioUrl: "",
        noticePeriod: "",
        currentLocation: "",
      })
    } catch {
      setStatus("error")
    }
  }

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E4E4DF] text-sm text-[#111318] focus:outline-none focus:border-[#2563EB]"

  return (
    <>
      {/* Our Culture Section */}
      <section className="w-full bg-white py-20 sm:py-24 border-b border-[#E4E4DF]">
        <div className="frame-full">
          <SectionIntro
            eyebrow="01 / Our Culture"
            title="Work built around curiosity, collaboration, and engineering standards."
            description={careersContent.cultureIntro}
            className="mb-14"
          />

          <div className="divide-y divide-[#E4E4DF] border-t border-b border-[#E4E4DF]">
            {careersContent.culturePillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.06}>
                <div className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
                  <div className="lg:col-span-2 font-mono-tech text-sm text-[#2563EB]">
                    {pillar.index} //
                  </div>
                  <div className="lg:col-span-4 font-display font-bold text-2xl text-[#111318]">
                    {pillar.title}
                  </div>
                  <div className="lg:col-span-6 text-base text-[#525866] leading-relaxed">
                    {pillar.description}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Careers & Internships Interactive Stage */}
      <section id="internships" className="w-full bg-[#F6F5F1] py-20 sm:py-24 scroll-mt-24">
        <div className="frame-full">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow-mono mb-2">02 / Careers at Charvex</div>
              <h2 className="display-section text-[#111318]">
                Explore job openings and internship opportunities
              </h2>
            </div>

            <a
              href={brandAssets.externalPortals.internshipsAndCourses}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-pill-blue"
              style={{ padding: "0.75rem 1.45rem", fontSize: "0.86rem" }}
            >
              <span>Internships &amp; Courses</span>
              <ExternalLink size={14} />
            </a>
          </div>

          {/* Tab Switcher: Job Openings vs Internships */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <button
              type="button"
              onClick={() => setActiveTab("jobs")}
              className="px-5 py-2.5 rounded-full text-sm font-display font-semibold transition-all"
              style={{
                background: activeTab === "jobs" ? "#111318" : "#FFFFFF",
                color: activeTab === "jobs" ? "#FFFFFF" : "#111318",
                border: activeTab === "jobs" ? "1px solid #111318" : "1px solid #E4E4DF",
              }}
            >
              Job Openings ({careersContent.jobOpenings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("internships")}
              className="px-5 py-2.5 rounded-full text-sm font-display font-semibold transition-all"
              style={{
                background: activeTab === "internships" ? "#111318" : "#FFFFFF",
                color: activeTab === "internships" ? "#FFFFFF" : "#111318",
                border: activeTab === "internships" ? "1px solid #111318" : "1px solid #E4E4DF",
              }}
            >
              Internships ({careersContent.internshipTracks.length})
            </button>
          </div>

          {activeTab === "jobs" ? (
            <div className="grid grid-cols-1 gap-6">
              {careersContent.jobOpenings.map((job) => (
                <div
                  key={job.id}
                  className="bg-white border border-[#E4E4DF] rounded-2xl p-7 sm:p-9 flex flex-wrap items-center justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-[#EEF3FB] text-[#2563EB]">
                        {job.mode}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#717786]">
                        <MapPin size={12} className="text-[#2563EB]" />
                        {job.location}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#111318]">
                      {job.title}
                    </h3>
                    <p className="text-sm text-[#525866]">{job.department}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(job.title)}
                    className="cta-pill-dark"
                  >
                    <span>Apply</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {careersContent.internshipTracks.map((track, idx) => (
                <div
                  key={track}
                  className="bg-white border border-[#E4E4DF] rounded-2xl p-6 flex flex-col justify-between gap-6 hover:border-[#2563EB]/60 transition-colors"
                >
                  <div className="space-y-2">
                    <span className="font-mono-tech text-xs text-[#2563EB]">
                      TRACK 0{idx + 1}
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#111318]">
                      {track}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#E4E4DF]">
                    <span className="font-mono-tech text-[11px] text-[#717786]">
                      Bengaluru / Virtual
                    </span>
                    <button
                      type="button"
                      onClick={() => openModal(track)}
                      className="cta-pill-dark"
                      style={{ padding: "0.55rem 1.15rem", fontSize: "0.8rem" }}
                    >
                      <span>Apply</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 text-sm text-[#525866]">
            Direct HR inquiries:{" "}
            <a
              href={`mailto:${brandAssets.emails.hr}`}
              className="font-display font-semibold text-[#111318] hover:text-[#2563EB]"
            >
              {brandAssets.emails.hr}
            </a>
          </div>
        </div>
      </section>

      {/* Application Modal matching live fields */}
      <AnimatePresence>
        {modalRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalRole(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#F6F5F1] border border-[#E4E4DF] rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <div className="eyebrow-mono mb-1">Charvex Global Careers</div>
                  <h3 className="font-display font-bold text-2xl text-[#111318]">
                    Apply for {modalRole}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalRole(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-full border border-[#E4E4DF] bg-white flex items-center justify-center text-[#111318]"
                >
                  <X size={16} />
                </button>
              </div>

              {status === "success" ? (
                <div className="py-10 text-center space-y-3 bg-white rounded-xl border border-[#E4E4DF] p-6">
                  <CheckCircle2 size={46} className="text-[#2563EB] mx-auto" />
                  <h4 className="font-display font-bold text-xl text-[#111318]">
                    Application Submitted
                  </h4>
                  <p className="text-sm text-[#525866]">
                    Thank you for applying for {modalRole}. Our HR team at{" "}
                    <span className="font-semibold text-[#111318]">{brandAssets.emails.hr}</span>{" "}
                    will review your details.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#111318] mb-1">
                        Full Name *
                      </label>
                      <input
                        required
                        value={form.fullName}
                        onChange={(e) => setForm((s) => ({ ...s, fullName: e.target.value }))}
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111318] mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#111318] mb-1">
                        Phone Number *
                      </label>
                      <input
                        required
                        value={form.phone}
                        onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
                        placeholder="+91 ..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111318] mb-1">
                        Current Role / Status
                      </label>
                      <input
                        value={form.currentRole}
                        onChange={(e) => setForm((s) => ({ ...s, currentRole: e.target.value }))}
                        placeholder="Student / Working Professional"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#111318] mb-1">
                        Total Experience (Years)
                      </label>
                      <input
                        value={form.totalExperience}
                        onChange={(e) => setForm((s) => ({ ...s, totalExperience: e.target.value }))}
                        placeholder="e.g. 1"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111318] mb-1">
                        Relevant Experience (Years)
                      </label>
                      <input
                        value={form.relevantExperience}
                        onChange={(e) => setForm((s) => ({ ...s, relevantExperience: e.target.value }))}
                        placeholder="e.g. 1"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#111318] mb-1">
                        Primary Skills *
                      </label>
                      <input
                        required
                        value={form.primarySkills}
                        onChange={(e) => setForm((s) => ({ ...s, primarySkills: e.target.value }))}
                        placeholder="Python, SQL, ML..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111318] mb-1">
                        Tech Stack / Tools
                      </label>
                      <input
                        value={form.techStack}
                        onChange={(e) => setForm((s) => ({ ...s, techStack: e.target.value }))}
                        placeholder="React, Next.js, PyTorch..."
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label className="block text-xs font-semibold text-[#111318] mb-1">
                        Notice Period
                      </label>
                      <input
                        value={form.noticePeriod}
                        onChange={(e) => setForm((s) => ({ ...s, noticePeriod: e.target.value }))}
                        placeholder="Immediate / 30 days"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#111318] mb-1">
                        LinkedIn / GitHub / Portfolio URL
                      </label>
                      <input
                        value={form.portfolioUrl}
                        onChange={(e) => setForm((s) => ({ ...s, portfolioUrl: e.target.value }))}
                        placeholder="https://..."
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111318] mb-1">
                      Current Location
                    </label>
                    <input
                      value={form.currentLocation}
                      onChange={(e) => setForm((s) => ({ ...s, currentLocation: e.target.value }))}
                      placeholder="Bengaluru, Karnataka"
                      className={inputClass}
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-xs text-red-600">
                      Submission failed. Please email {brandAssets.emails.hr} directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="cta-pill-dark w-full justify-center"
                    style={{ opacity: status === "submitting" ? 0.7 : 1 }}
                  >
                    <span>{status === "submitting" ? "Submitting..." : "Submit Application"}</span>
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
