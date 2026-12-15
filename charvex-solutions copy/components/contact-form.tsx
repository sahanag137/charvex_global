"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Building2 } from "lucide-react"
import { SectionContainer, SectionHeading, ScrollReveal } from "./ui-primitives"
import { companyInfo, servicesData } from "@/lib/company-data"

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().optional(),
  company: z.string().trim().optional(),
  service: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please describe your inquiry (at least 10 characters)"),
})

type ContactFormValues = z.infer<typeof contactFormSchema>

export function ContactForm() {
  const searchParams = useSearchParams()
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [serverError, setServerError] = useState("")
  const [referenceId, setReferenceId] = useState("")

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    },
  })

  useEffect(() => {
    const prefillService = searchParams.get("service")
    const prefillProject = searchParams.get("project")
    if (prefillService) setValue("service", prefillService)
    if (prefillProject) {
      setValue("message", `I would like to learn more about a solution similar to ${prefillProject}.`)
    }
  }, [searchParams, setValue])

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState("sending")
    setServerError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const data = await response.json()

      if (!response.ok || !data.success) {
        setServerError(data.error || "Unable to send your message right now.")
        setSubmitState("error")
        return
      }

      setReferenceId(data.referenceId || "")
      setSubmitState("success")
      reset()
    } catch {
      setServerError("Network error while sending. Please email support@charvexglobal.com directly.")
      setSubmitState("error")
    }
  }

  const inputBase =
    "w-full px-4 py-3 rounded-xl bg-white border border-[#E3DED5] text-sm sm:text-[0.9375rem] text-[#252421] placeholder:text-[#9A968E] focus:outline-none focus:border-[#C87549] focus:ring-2 focus:ring-[#C87549]/15 transition-all"

  return (
    <SectionContainer bg="secondary">
      <div className="container-main">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 items-start"
          style={{ gap: "clamp(2.5rem, 5.5vw, 5rem)" }}
        >
          {/* Left: Direct Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Direct Channels"
              title="Connect with our Bengaluru team"
              subtitle="Reach our support, general inquiry, or HR desks directly."
            />

            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Support",
                  value: companyInfo.contact.supportEmail,
                  href: `mailto:${companyInfo.contact.supportEmail}`,
                },
                {
                  icon: Mail,
                  label: "General Inquiries",
                  value: companyInfo.contact.generalEmail,
                  href: `mailto:${companyInfo.contact.generalEmail}`,
                },
                {
                  icon: Mail,
                  label: "Human Resources",
                  value: companyInfo.contact.hrEmail,
                  href: `mailto:${companyInfo.contact.hrEmail}`,
                },
                {
                  icon: Phone,
                  label: "Company / Support Phone",
                  value: companyInfo.contact.companyPhone,
                  href: `tel:${companyInfo.contact.companyPhoneRaw}`,
                },
                {
                  icon: Phone,
                  label: "Leadership Direct",
                  value: companyInfo.contact.ceoPhone,
                  href: `tel:${companyInfo.contact.ceoPhone.replace(/\s+/g, "")}`,
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-[#E3DED5] hover:border-[#C87549] transition-colors group"
                  data-cursor="link"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F2E5DB] flex items-center justify-center flex-shrink-0">
                    <Icon size={17} style={{ color: "#C87549" }} />
                  </div>
                  <div>
                    <div className="text-eyebrow mb-0.5">{label}</div>
                    <div className="font-heading font-semibold text-sm sm:text-base text-[#252421] group-hover:text-[#C87549] transition-colors">
                      {value}
                    </div>
                  </div>
                </a>
              ))}

              <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#E3DED5] space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin size={17} style={{ color: "#C87549", marginTop: "3px", flexShrink: 0 }} />
                  <div>
                    <div className="text-eyebrow mb-1">Registered Office</div>
                    <p className="text-sm text-[#252421] leading-relaxed">
                      {companyInfo.headquarters.line1}
                      <br />
                      {companyInfo.headquarters.line2}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-3 border-t border-[#E3DED5]">
                  <Building2 size={16} style={{ color: "#C87549", flexShrink: 0 }} />
                  <span className="text-xs text-[#74716B]">
                    {companyInfo.legalName} · LLPIN {companyInfo.llpin}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="left">
              <div className="bg-white border border-[#E3DED5] rounded-3xl p-6 sm:p-10 shadow-sm">
                <AnimatePresence mode="wait">
                  {submitState === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="py-12 px-4 text-center space-y-4"
                    >
                      <CheckCircle2 size={52} style={{ color: "#C87549", margin: "0 auto" }} />
                      <h3 className="font-heading font-bold text-2xl text-[#252421]">
                        Message Received
                      </h3>
                      <p className="text-sm sm:text-base text-[#74716B] max-w-md mx-auto">
                        Thank you for reaching out to Charvex Global LLP. Our team will follow up promptly.
                      </p>
                      {referenceId && (
                        <div className="inline-block px-3 py-1 rounded-md bg-[#FAF8F3] border border-[#E3DED5] text-xs font-mono text-[#74716B]">
                          Reference: {referenceId}
                        </div>
                      )}
                      <div className="pt-3">
                        <button
                          type="button"
                          onClick={() => setSubmitState("idle")}
                          className="btn-secondary"
                        >
                          Send Another Inquiry
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit(onSubmit)}
                      noValidate
                      className="space-y-5"
                    >
                      <div>
                        <div className="text-eyebrow mb-1">Project Inquiry</div>
                        <h3 className="font-heading font-bold text-2xl text-[#252421]">
                          Tell us what you are building
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-name" className="block text-xs font-semibold text-[#252421] mb-1.5">
                            Full Name *
                          </label>
                          <input
                            id="contact-name"
                            {...register("name")}
                            placeholder="Your full name"
                            className={inputBase}
                          />
                          {errors.name && (
                            <p className="mt-1 text-xs text-[#DC2626]">{errors.name.message}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#252421] mb-1.5">
                            Email Address *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            {...register("email")}
                            placeholder="you@company.com"
                            className={inputBase}
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-[#DC2626]">{errors.email.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#252421] mb-1.5">
                            Phone / WhatsApp
                          </label>
                          <input
                            id="contact-phone"
                            {...register("phone")}
                            placeholder="+91 ..."
                            className={inputBase}
                          />
                        </div>

                        <div>
                          <label htmlFor="contact-company" className="block text-xs font-semibold text-[#252421] mb-1.5">
                            Organization / Institution
                          </label>
                          <input
                            id="contact-company"
                            {...register("company")}
                            placeholder="Company or school name"
                            className={inputBase}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-service" className="block text-xs font-semibold text-[#252421] mb-1.5">
                          Area of Interest
                        </label>
                        <select id="contact-service" {...register("service")} className={inputBase}>
                          <option value="">Select a capability or topic</option>
                          {servicesData.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="Afravex Platform">Afravex Platform</option>
                          <option value="Internships & Courses">Internships &amp; Courses</option>
                          <option value="General Consulting">General Consulting</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="block text-xs font-semibold text-[#252421] mb-1.5">
                          Project Scope or Message *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          {...register("message")}
                          placeholder="Share your goals, timeline, and requirements..."
                          className={inputBase}
                        />
                        {errors.message && (
                          <p className="mt-1 text-xs text-[#DC2626]">{errors.message.message}</p>
                        )}
                      </div>

                      {submitState === "error" && (
                        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-[#DC2626]">
                          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                          <span>{serverError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitState === "sending"}
                        className="btn-primary w-full"
                        style={{ padding: "1rem 1.75rem", opacity: submitState === "sending" ? 0.7 : 1 }}
                        data-cursor="button"
                      >
                        {submitState === "sending" ? "Sending inquiry..." : "Send Message"}
                        <Send size={15} />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}
