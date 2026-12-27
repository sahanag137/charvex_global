"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react"
import { brandAssets } from "@/lib/charvex-source"

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  company: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please share a message of at least 10 characters"),
})

type ContactValues = z.infer<typeof schema>

export function ContactShowcase() {
  const searchParams = useSearchParams()
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [referenceId, setReferenceId] = useState("")

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    },
  })

  useEffect(() => {
    const svc = searchParams.get("service")
    if (svc) {
      setValue("message", `Hello Charvex Team, I would like to discuss ${svc} requirements.`)
    }
  }, [searchParams, setValue])

  const onSubmit = async (values: ContactValues) => {
    setState("sending")
    setErrorMsg("")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || "Unable to submit enquiry.")
        setState("error")
        return
      }
      setReferenceId(data.referenceId || "")
      setState("success")
      reset()
    } catch {
      setErrorMsg("Network error. Please email info@charvexglobal.com directly.")
      setState("error")
    }
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-white border border-[#E4E4DF] text-sm sm:text-base text-[#111318] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB]"

  return (
    <section className="w-full bg-[var(--surface-primary)] py-16 sm:py-24 border-b border-[#E4E4DF]">
      <div className="frame-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Preserved Channels & Bengaluru Address */}
        <div className="lg:col-span-5 space-y-5">
          <div className="eyebrow-mono">Direct Channels</div>

          {[
            {
              icon: Mail,
              label: "General Inquiries",
              value: brandAssets.emails.info,
              href: `mailto:${brandAssets.emails.info}`,
            },
            {
              icon: Mail,
              label: "Human Resources",
              value: brandAssets.emails.hr,
              href: `mailto:${brandAssets.emails.hr}`,
            },
            {
              icon: Mail,
              label: "Support",
              value: brandAssets.emails.support,
              href: `mailto:${brandAssets.emails.support}`,
            },
            {
              icon: Phone,
              label: "CEO · WhatsApp",
              value: brandAssets.phones.ceoDisplay,
              href: brandAssets.socials.whatsappDirect,
              external: true,
            },
            {
              icon: Phone,
              label: "Company · Phone / WhatsApp",
              value: brandAssets.phones.companyDisplay,
              href: brandAssets.socials.whatsappCompany,
              external: true,
            },
          ].map(({ icon: Icon, label, value, href, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#E4E4DF] hover:border-[#2563EB]/45 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F6F5F1] border border-[#E4E4DF] flex items-center justify-center text-[#111318] group-hover:text-[#2563EB] transition-colors">
                  <Icon size={17} />
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#717786]">
                    {label}
                  </div>
                  <div className="font-display font-semibold text-sm sm:text-base text-[#111318] group-hover:text-[#2563EB] transition-colors">
                    {value}
                  </div>
                </div>
              </div>
              {external && <ExternalLink size={14} className="text-[#717786]" />}
            </a>
          ))}

          {/* Full Bengaluru Address Card */}
          <a
            href={brandAssets.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-5 rounded-2xl bg-white border border-[#E4E4DF] space-y-2 hover:border-[#2563EB]/45 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#2563EB] inline-flex items-center gap-1.5">
                <MapPin size={12} /> Registered Office
              </span>
              <ExternalLink size={13} className="text-[#717786]" />
            </div>
            <div className="text-sm text-[#525866] leading-relaxed">
              {brandAssets.addressLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </a>

          {/* Social Links */}
          <div className="flex flex-wrap gap-2 pt-2">
            <a
              href={brandAssets.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-[#E4E4DF] bg-white text-xs font-mono-tech text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              LinkedIn ↗
            </a>
            <a
              href={brandAssets.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-[#E4E4DF] bg-white text-xs font-mono-tech text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              Instagram ↗
            </a>
          </div>
        </div>

        {/* Right: Send an Enquiry Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-white border border-[#E4E4DF] p-7 sm:p-10 shadow-[0_14px_38px_rgba(17,19,24,0.05)]">
            {state === "success" ? (
              <div className="py-12 px-4 text-center space-y-4 bg-[#F6F5F1] rounded-2xl border border-[#E4E4DF]">
                <CheckCircle2 size={50} className="text-emerald-600 mx-auto" />
                <h2 className="font-display font-bold text-2xl text-[#111318]">
                  Enquiry Sent
                </h2>
                <p className="text-sm sm:text-base text-[#525866] max-w-md mx-auto">
                  Thank you for contacting Charvex Global LLP. Our team will get back to you promptly.
                </p>
                {referenceId && (
                  <div className="inline-block px-3 py-1 rounded-full bg-white border border-[#E4E4DF] font-mono-tech text-xs text-[#2563EB]">
                    Reference: {referenceId}
                  </div>
                )}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setState("idle")}
                    className="cta-pill-dark"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate className="space-y-5">
                <div>
                  <div className="eyebrow-mono mb-1">Project &amp; Consulting</div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111318]">
                    Send an Enquiry
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-[#111318] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      {...register("name")}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-[#111318] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      {...register("email")}
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold text-[#111318] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      {...register("phone")}
                      placeholder="+91 ..."
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="c-company" className="block text-xs font-semibold text-[#111318] mb-1.5">
                      Company (Optional)
                    </label>
                    <input
                      id="c-company"
                      {...register("company")}
                      placeholder="Organization name"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-xs font-semibold text-[#111318] mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    {...register("message")}
                    placeholder="Tell us about your project, timeline, and requirements..."
                    className={inputClass}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
                  )}
                </div>

                {state === "error" && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="cta-pill-dark w-full justify-center"
                  style={{ padding: "1rem 1.75rem", opacity: state === "sending" ? 0.7 : 1 }}
                >
                  <span>{state === "sending" ? "Sending..." : "Send Enquiry"}</span>
                  <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
