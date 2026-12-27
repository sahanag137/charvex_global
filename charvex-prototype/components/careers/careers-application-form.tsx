"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  FileText,
  GraduationCap,
  Link2,
  Loader2,
  MailCheck,
  MailWarning,
  Plus,
  Send,
  Upload,
  User,
  Wrench,
  X,
} from "lucide-react"
import type { CareerPosition } from "@/lib/careers-data"
import {
  MAX_RESUME_BYTES,
  educationSchema,
  experienceSchema,
  formatBytes,
  personalInfoSchema,
  profilesSchema,
  skillsSchema,
  validateResumeFileClient,
} from "@/lib/careers-validation"

interface CareersApplicationFormProps {
  job: CareerPosition
}

interface SubmissionSuccess {
  applicationId: string
  jobTitle: string
  submittedAt: string
  emailSent: boolean
  emailNote: string
}

const STEPS = [
  { id: 1, title: "Personal", icon: User },
  { id: 2, title: "Education", icon: GraduationCap },
  { id: 3, title: "Skills", icon: Wrench },
  { id: 4, title: "Experience", icon: Briefcase },
  { id: 5, title: "Profiles", icon: Link2 },
  { id: 6, title: "Resume & Review", icon: FileText },
] as const

const ease = [0.22, 1, 0.36, 1] as const

const inputClass =
  "w-full px-4 py-3 rounded-xl bg-white border border-[#E4E4DF] text-sm text-[#111318] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all duration-200"
const labelClass = "block font-display text-xs font-semibold text-[#111318] mb-1.5"
const errorTextClass = "mt-1.5 text-xs text-red-600 flex items-center gap-1"

const fieldContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.04,
    },
  },
}

const fieldItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease },
  },
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease }}
      className={errorTextClass}
      role="alert"
    >
      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
      {message}
    </motion.p>
  )
}

function SkillTagInput({
  id,
  label,
  placeholder,
  values,
  onChange,
  error,
  required,
}: {
  id: string
  label: string
  placeholder: string
  values: string[]
  onChange: (next: string[]) => void
  error?: string
  required?: boolean
}) {
  const [draft, setDraft] = useState("")

  const commitToken = (raw: string) => {
    const cleaned = raw
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0 && item.length <= 60)
    if (cleaned.length === 0) return

    const next = [...values]
    for (const token of cleaned) {
      if (!next.some((existing) => existing.toLowerCase() === token.toLowerCase())) {
        next.push(token)
      }
    }
    onChange(next)
    setDraft("")
  }

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault()
              commitToken(draft)
            }
          }}
          placeholder={placeholder}
          className={inputClass}
        />
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => commitToken(draft)}
          className="px-4 py-3 rounded-xl bg-[#111318] text-white text-xs font-display font-semibold hover:bg-[#2563EB] transition-colors shrink-0 inline-flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" />
          Add
        </motion.button>
      </div>
      {values.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2.5">
          <AnimatePresence>
            {values.map((item) => (
              <motion.span
                key={item}
                layout
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.2, ease }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF3FB] border border-[#2563EB]/20 font-mono-tech text-[11px] text-[#111318]"
              >
                {item}
                <button
                  type="button"
                  aria-label={`Remove ${item}`}
                  onClick={() => onChange(values.filter((v) => v !== item))}
                  className="text-[#525866] hover:text-red-600 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      )}
      <FieldError message={error} />
    </div>
  )
}

export function CareersApplicationForm({ job }: CareersApplicationFormProps) {
  const prefersReduced = useReducedMotion()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState(1)
  const [isDraggingFile, setIsDraggingFile] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null)

  const [personal, setPersonal] = useState({
    fullName: "",
    email: "",
    phone: "",
    currentLocation: "",
  })

  const [education, setEducation] = useState({
    highestQualification: "",
    degreeCourse: "",
    institution: "",
    graduationYear: "",
    academicDetails: "",
  })

  const [skills, setSkills] = useState({
    technicalSkills: [] as string[],
    programmingLanguages: [] as string[],
    frameworks: [] as string[],
    tools: [] as string[],
    certifications: "",
  })

  const [experience, setExperience] = useState({
    experienceLevel: (job.employmentType === "internship" ? "fresher" : "experienced") as
      | "fresher"
      | "experienced",
    totalYears: job.employmentType === "internship" ? "0" : "",
    previousRole: "",
    internshipExperience: "",
    projectExperience: "",
    noticePeriod: "",
  })

  const [profiles, setProfiles] = useState({
    githubUrl: "",
    linkedinUrl: "",
    portfolioUrl: "",
  })

  const [resumeFile, setResumeFile] = useState<File | null>(null)

  const collectZodErrors = (
    issues: Array<{ path: (string | number)[]; message: string }>
  ): Record<string, string> => {
    const map: Record<string, string> = {}
    for (const issue of issues) {
      const key = String(issue.path[0] ?? "form")
      if (!map[key]) {
        map[key] = issue.message
      }
    }
    return map
  }

  const validateCurrentStep = (targetStep: number): boolean => {
    setSubmitError(null)

    if (targetStep === 1) {
      const res = personalInfoSchema.safeParse(personal)
      if (!res.success) {
        setErrors(collectZodErrors(res.error.issues))
        return false
      }
    } else if (targetStep === 2) {
      const res = educationSchema.safeParse(education)
      if (!res.success) {
        setErrors(collectZodErrors(res.error.issues))
        return false
      }
    } else if (targetStep === 3) {
      const res = skillsSchema.safeParse(skills)
      if (!res.success) {
        setErrors(collectZodErrors(res.error.issues))
        return false
      }
    } else if (targetStep === 4) {
      const res = experienceSchema.safeParse(experience)
      if (!res.success) {
        setErrors(collectZodErrors(res.error.issues))
        return false
      }
    } else if (targetStep === 5) {
      const res = profilesSchema.safeParse(profiles)
      if (!res.success) {
        setErrors(collectZodErrors(res.error.issues))
        return false
      }
    } else if (targetStep === 6) {
      const fileError = validateResumeFileClient(resumeFile)
      if (fileError) {
        setErrors({ resume: fileError })
        return false
      }
    }

    setErrors({})
    return true
  }

  const handleNext = () => {
    if (!validateCurrentStep(step)) return
    setDirection(1)
    setStep((prev) => Math.min(STEPS.length, prev + 1))
  }

  const handlePrev = () => {
    setErrors({})
    setSubmitError(null)
    setDirection(-1)
    setStep((prev) => Math.max(1, prev - 1))
  }

  const acceptSelectedFile = (file: File | null) => {
    const fileError = validateResumeFileClient(file)
    if (fileError) {
      setResumeFile(null)
      setErrors((prev) => ({ ...prev, resume: fileError }))
      return
    }
    setResumeFile(file)
    setErrors((prev) => {
      const copy = { ...prev }
      delete copy.resume
      return copy
    })
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    acceptSelectedFile(event.target.files?.[0] || null)
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDraggingFile(false)
    acceptSelectedFile(event.dataTransfer.files?.[0] || null)
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!validateCurrentStep(6) || !resumeFile || submitting) return

    setSubmitting(true)
    setSubmitError(null)

    try {
      const formData = new FormData()
      formData.append(
        "payload",
        JSON.stringify({
          jobSlug: job.slug,
          personal,
          education,
          skills,
          experience,
          profiles,
        })
      )
      formData.append("resume", resumeFile)

      const response = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        setSubmitError(
          data.error ||
            "Unable to submit your application right now. Please review your details and try again."
        )
        return
      }

      setSuccess({
        applicationId: data.applicationId,
        jobTitle: data.jobTitle,
        submittedAt: data.submittedAt,
        emailSent: Boolean(data.emailSent),
        emailNote: data.emailNote || "",
      })
    } catch {
      setSubmitError(
        "A network error occurred while submitting your application. Your entries have been preserved—please try again."
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease }}
        className="rounded-3xl bg-white border border-[#E4E4DF] p-8 sm:p-12 shadow-[0_20px_50px_rgba(17,19,24,0.06)] space-y-6 text-center max-w-2xl mx-auto"
      >
        <motion.div
          initial={prefersReduced ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease }}
          className="w-16 h-16 rounded-2xl bg-[#EEF3FB] text-[#2563EB] flex items-center justify-center mx-auto"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-8 h-8"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <motion.circle
              cx="12"
              cy="12"
              r="9"
              initial={prefersReduced ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease }}
            />
            <motion.path
              d="M8.5 12.5l2.5 2.5 4.8-5.2"
              initial={prefersReduced ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.3, ease }}
            />
          </svg>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.2, ease }}
          className="space-y-2"
        >
          <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#2563EB]">
            Application Recorded
          </div>
          <h2 className="font-display font-bold text-3xl text-[#111318] tracking-[-0.02em]">
            Thank you for applying, {personal.fullName}.
          </h2>
          <p className="text-sm sm:text-base text-[#525866]">
            Your application for <strong className="text-[#111318]">{success.jobTitle}</strong> has been saved for review by our team.
          </p>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.28, ease }}
          className="rounded-2xl bg-[#F6F5F1] border border-[#E4E4DF] p-6 space-y-1.5"
        >
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#717786]">
            Unique Application ID
          </div>
          <div
            data-testid="application-id"
            className="font-mono-tech text-2xl sm:text-3xl font-bold text-[#2563EB]"
          >
            {success.applicationId}
          </div>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.36 }}
          className={`rounded-xl border px-4 py-3 text-xs sm:text-sm flex items-start gap-2.5 text-left ${
            success.emailSent
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-amber-50 border-amber-200 text-amber-900"
          }`}
        >
          {success.emailSent ? (
            <MailCheck className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <MailWarning className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <span>{success.emailNote}</span>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/careers" className="cta-pill-dark">
            Back to Careers
          </Link>
          <Link href={`/careers/${job.slug}`} className="cta-pill-outline">
            View Role Details
          </Link>
        </div>
      </motion.div>
    )
  }

  const progressPercent = ((step - 1) / (STEPS.length - 1)) * 100

  return (
    <motion.form
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease }}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-white border border-[#E4E4DF] p-6 sm:p-10 shadow-[0_18px_48px_rgba(17,19,24,0.05)] space-y-8"
    >
      {/* Associated Role Banner with separate metadata rows */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E4E4DF]">
        <div className="space-y-3 flex-1">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#2563EB]">
            Applying For · {job.id}
          </div>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#111318]">
            {job.title}
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-xs sm:text-sm pt-1 max-w-xl">
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <dt className="text-[#717786] min-w-[115px]">Location</dt>
              <dd className="font-medium text-[#111318]">{job.location}</dd>
            </div>
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <dt className="text-[#717786] min-w-[115px]">Employment Type</dt>
              <dd className="font-medium text-[#111318]">{job.employmentLabel}</dd>
            </div>
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <dt className="text-[#717786] min-w-[115px]">Department</dt>
              <dd className="font-medium text-[#111318]">{job.department}</dd>
            </div>
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <dt className="text-[#717786] min-w-[115px]">Experience</dt>
              <dd className="font-medium text-[#111318]">{job.experience}</dd>
            </div>
          </dl>
        </div>

        <span className="self-start font-mono-tech text-xs px-3 py-1.5 rounded-full bg-[#F6F5F1] border border-[#E4E4DF] text-[#111318] shrink-0">
          Step {step} of {STEPS.length}
        </span>
      </div>

      {/* Animated Stepper & Progress Line */}
      <div className="space-y-4">
        <div className="relative h-1.5 w-full rounded-full bg-[#E4E4DF] overflow-hidden">
          <motion.div
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: prefersReduced ? 0 : 0.42, ease }}
            className="h-full bg-[#2563EB] rounded-full"
          />
        </div>

        <ol className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {STEPS.map((item) => {
            const Icon = item.icon
            const active = item.id === step
            const completed = item.id < step

            return (
              <motion.li
                key={item.id}
                animate={
                  prefersReduced
                    ? undefined
                    : { scale: active ? 1.02 : 1 }
                }
                transition={{ duration: 0.2, ease }}
                className={`relative flex items-center gap-1.5 px-2.5 py-2.5 rounded-xl border text-[11px] font-display font-semibold transition-colors ${
                  active
                    ? "bg-[#111318] text-white border-[#111318] shadow-sm"
                    : completed
                      ? "bg-[#EEF3FB] text-[#2563EB] border-[#2563EB]/25"
                      : "bg-[#F6F5F1] text-[#717786] border-[#E4E4DF]"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{item.title}</span>
              </motion.li>
            )
          })}
        </ol>
      </div>

      {/* Direction-Aware Animated Step Body */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={step}
          custom={direction}
          initial={prefersReduced ? false : { opacity: 0, x: direction > 0 ? 22 : -22 }}
          animate={{ opacity: 1, x: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, x: direction > 0 ? -18 : 18 }}
          transition={{ duration: 0.26, ease }}
          className="space-y-5 min-h-[260px]"
        >
          {step === 1 && (
            <motion.div
              variants={prefersReduced ? undefined : fieldContainerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-5"
            >
              <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                <h3 className="font-display font-bold text-xl text-[#111318]">
                  Personal Information
                </h3>
                <p className="text-sm text-[#525866] mt-0.5">
                  Share how our recruitment team can reach you regarding your application.
                </p>
              </motion.div>
              <div className="grid sm:grid-cols-2 gap-4">
                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="fullName" className={labelClass}>
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={personal.fullName}
                    onChange={(e) => setPersonal({ ...personal, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                  <FieldError message={errors.fullName} />
                </motion.div>

                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="email" className={labelClass}>
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={personal.email}
                    onChange={(e) => setPersonal({ ...personal, email: e.target.value })}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                  <FieldError message={errors.email} />
                </motion.div>

                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={personal.phone}
                    onChange={(e) => setPersonal({ ...personal, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                  <FieldError message={errors.phone} />
                </motion.div>

                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="currentLocation" className={labelClass}>
                    Current Location <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="currentLocation"
                    type="text"
                    value={personal.currentLocation}
                    onChange={(e) => setPersonal({ ...personal, currentLocation: e.target.value })}
                    placeholder="e.g. Bengaluru"
                    className={inputClass}
                  />
                  <FieldError message={errors.currentLocation} />
                </motion.div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              variants={prefersReduced ? undefined : fieldContainerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-5"
            >
              <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                <h3 className="font-display font-bold text-xl text-[#111318]">
                  Education Background
                </h3>
                <p className="text-sm text-[#525866] mt-0.5">
                  Tell us about your academic foundation and graduation timeline.
                </p>
              </motion.div>
              <div className="grid sm:grid-cols-2 gap-4">
                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="highestQualification" className={labelClass}>
                    Highest Qualification <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="highestQualification"
                    value={education.highestQualification}
                    onChange={(e) =>
                      setEducation({ ...education, highestQualification: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">Select qualification</option>
                    <option value="Bachelor's Degree">Bachelor&apos;s Degree</option>
                    <option value="Master's Degree">Master&apos;s Degree</option>
                    <option value="Diploma">Diploma</option>
                    <option value="PhD / Doctorate">PhD / Doctorate</option>
                    <option value="Currently Pursuing">Currently Pursuing</option>
                    <option value="Other">Other</option>
                  </select>
                  <FieldError message={errors.highestQualification} />
                </motion.div>

                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="degreeCourse" className={labelClass}>
                    Degree / Course <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="degreeCourse"
                    type="text"
                    value={education.degreeCourse}
                    onChange={(e) => setEducation({ ...education, degreeCourse: e.target.value })}
                    placeholder="e.g. B.E. Computer Science"
                    className={inputClass}
                  />
                  <FieldError message={errors.degreeCourse} />
                </motion.div>

                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="institution" className={labelClass}>
                    College / University <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="institution"
                    type="text"
                    value={education.institution}
                    onChange={(e) => setEducation({ ...education, institution: e.target.value })}
                    placeholder="Name of institution"
                    className={inputClass}
                  />
                  <FieldError message={errors.institution} />
                </motion.div>

                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="graduationYear" className={labelClass}>
                    Graduation Year <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="graduationYear"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={education.graduationYear}
                    onChange={(e) => setEducation({ ...education, graduationYear: e.target.value })}
                    placeholder="e.g. 2026"
                    className={inputClass}
                  />
                  <FieldError message={errors.graduationYear} />
                </motion.div>

                <motion.div
                  variants={prefersReduced ? undefined : fieldItemVariants}
                  className="sm:col-span-2"
                >
                  <label htmlFor="academicDetails" className={labelClass}>
                    Relevant Academic Information (Optional)
                  </label>
                  <textarea
                    id="academicDetails"
                    rows={3}
                    value={education.academicDetails}
                    onChange={(e) =>
                      setEducation({ ...education, academicDetails: e.target.value })
                    }
                    placeholder="Relevant coursework, honors, thesis focus, or CGPA if you wish to share."
                    className={inputClass}
                  />
                </motion.div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              variants={prefersReduced ? undefined : fieldContainerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-5"
            >
              <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                <h3 className="font-display font-bold text-xl text-[#111318]">
                  Technical Skills &amp; Tooling
                </h3>
                <p className="text-sm text-[#525866] mt-0.5">
                  Press Enter or click Add (or paste comma-separated items) to build your skill list.
                </p>
              </motion.div>
              <div className="space-y-4">
                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <SkillTagInput
                    id="technicalSkills"
                    label="Core Technical Skills"
                    placeholder="e.g. Python, SQL, REST APIs"
                    values={skills.technicalSkills}
                    onChange={(next) => setSkills({ ...skills, technicalSkills: next })}
                    error={errors.technicalSkills}
                    required
                  />
                </motion.div>
                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <SkillTagInput
                    id="programmingLanguages"
                    label="Programming Languages (Optional)"
                    placeholder="e.g. TypeScript, Python, Java"
                    values={skills.programmingLanguages}
                    onChange={(next) => setSkills({ ...skills, programmingLanguages: next })}
                  />
                </motion.div>
                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <SkillTagInput
                    id="frameworks"
                    label="Frameworks & Libraries (Optional)"
                    placeholder="e.g. Next.js, React, Scikit-learn"
                    values={skills.frameworks}
                    onChange={(next) => setSkills({ ...skills, frameworks: next })}
                  />
                </motion.div>
                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <SkillTagInput
                    id="tools"
                    label="Tools & Platforms (Optional)"
                    placeholder="e.g. Git, Docker, Figma, Vercel"
                    values={skills.tools}
                    onChange={(next) => setSkills({ ...skills, tools: next })}
                  />
                </motion.div>
                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="certifications" className={labelClass}>
                    Certifications (Optional)
                  </label>
                  <input
                    id="certifications"
                    type="text"
                    value={skills.certifications}
                    onChange={(e) => setSkills({ ...skills, certifications: e.target.value })}
                    placeholder="List any relevant completed certifications"
                    className={inputClass}
                  />
                </motion.div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              variants={prefersReduced ? undefined : fieldContainerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-5"
            >
              <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                <h3 className="font-display font-bold text-xl text-[#111318]">
                  Experience &amp; Projects
                </h3>
                <p className="text-sm text-[#525866] mt-0.5">
                  Both freshers and experienced candidates are welcome—highlight relevant project work clearly.
                </p>
              </motion.div>

              <motion.div
                variants={prefersReduced ? undefined : fieldItemVariants}
                className="flex gap-3"
              >
                {(["fresher", "experienced"] as const).map((level) => {
                  const selected = experience.experienceLevel === level
                  return (
                    <motion.button
                      key={level}
                      type="button"
                      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                      onClick={() => setExperience({ ...experience, experienceLevel: level })}
                      className={`px-5 py-2.5 rounded-xl font-display text-xs sm:text-sm font-semibold border transition-colors capitalize ${
                        selected
                          ? "bg-[#111318] text-white border-[#111318]"
                          : "bg-white text-[#525866] border-[#E4E4DF] hover:border-[#111318]"
                      }`}
                    >
                      {level}
                    </motion.button>
                  )
                })}
              </motion.div>

              <div className="grid sm:grid-cols-2 gap-4">
                <AnimatePresence>
                  {experience.experienceLevel === "experienced" && (
                    <>
                      <motion.div
                        key="totalYears"
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease }}
                      >
                        <label htmlFor="totalYears" className={labelClass}>
                          Total Experience (Years)
                        </label>
                        <input
                          id="totalYears"
                          type="text"
                          value={experience.totalYears}
                          onChange={(e) =>
                            setExperience({ ...experience, totalYears: e.target.value })
                          }
                          placeholder="e.g. 2"
                          className={inputClass}
                        />
                      </motion.div>
                      <motion.div
                        key="previousRole"
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease }}
                      >
                        <label htmlFor="previousRole" className={labelClass}>
                          Most Recent Role &amp; Organization
                        </label>
                        <input
                          id="previousRole"
                          type="text"
                          value={experience.previousRole}
                          onChange={(e) =>
                            setExperience({ ...experience, previousRole: e.target.value })
                          }
                          placeholder="e.g. Junior Analyst at ..."
                          className={inputClass}
                        />
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>

                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="noticePeriod" className={labelClass}>
                    Availability / Notice Period (Optional)
                  </label>
                  <input
                    id="noticePeriod"
                    type="text"
                    value={experience.noticePeriod}
                    onChange={(e) => setExperience({ ...experience, noticePeriod: e.target.value })}
                    placeholder="e.g. Immediate / 30 days"
                    className={inputClass}
                  />
                </motion.div>

                <motion.div
                  variants={prefersReduced ? undefined : fieldItemVariants}
                  className="sm:col-span-2"
                >
                  <label htmlFor="internshipExperience" className={labelClass}>
                    Internship Experience (Optional)
                  </label>
                  <textarea
                    id="internshipExperience"
                    rows={2}
                    value={experience.internshipExperience}
                    onChange={(e) =>
                      setExperience({ ...experience, internshipExperience: e.target.value })
                    }
                    placeholder="Summarize any prior internships, durations, and focus areas."
                    className={inputClass}
                  />
                </motion.div>

                <motion.div
                  variants={prefersReduced ? undefined : fieldItemVariants}
                  className="sm:col-span-2"
                >
                  <label htmlFor="projectExperience" className={labelClass}>
                    Relevant Projects / Practical Work <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="projectExperience"
                    rows={4}
                    value={experience.projectExperience}
                    onChange={(e) =>
                      setExperience({ ...experience, projectExperience: e.target.value })
                    }
                    placeholder="Describe 1–3 projects you built or contributed to, the technologies used, and your specific role."
                    className={inputClass}
                  />
                  <FieldError message={errors.projectExperience} />
                </motion.div>
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              variants={prefersReduced ? undefined : fieldContainerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-5"
            >
              <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                <h3 className="font-display font-bold text-xl text-[#111318]">
                  Professional Profiles
                </h3>
                <p className="text-sm text-[#525866] mt-0.5">
                  GitHub and LinkedIn profile URLs are required. Portfolio URL is optional. All URLs must start with https:// or http://.
                </p>
              </motion.div>
              <div className="space-y-4">
                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="githubUrl" className={labelClass}>
                    GitHub Profile URL <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="githubUrl"
                    type="url"
                    required
                    value={profiles.githubUrl}
                    onChange={(e) => setProfiles({ ...profiles, githubUrl: e.target.value })}
                    placeholder="https://github.com/username"
                    className={inputClass}
                  />
                  <FieldError message={errors.githubUrl} />
                </motion.div>

                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="linkedinUrl" className={labelClass}>
                    LinkedIn Profile URL <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="linkedinUrl"
                    type="url"
                    required
                    value={profiles.linkedinUrl}
                    onChange={(e) => setProfiles({ ...profiles, linkedinUrl: e.target.value })}
                    placeholder="https://linkedin.com/in/username"
                    className={inputClass}
                  />
                  <FieldError message={errors.linkedinUrl} />
                </motion.div>

                <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                  <label htmlFor="portfolioUrl" className={labelClass}>
                    Portfolio URL (Optional)
                  </label>
                  <input
                    id="portfolioUrl"
                    type="url"
                    value={profiles.portfolioUrl}
                    onChange={(e) => setProfiles({ ...profiles, portfolioUrl: e.target.value })}
                    placeholder="https://your-portfolio.com"
                    className={inputClass}
                  />
                  <FieldError message={errors.portfolioUrl} />
                </motion.div>
              </div>
            </motion.div>
          )}

          {step === 6 && (
            <motion.div
              variants={prefersReduced ? undefined : fieldContainerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                <h3 className="font-display font-bold text-xl text-[#111318]">
                  Upload Resume &amp; Review Application
                </h3>
                <p className="text-sm text-[#525866] mt-0.5">
                  Attach your resume in PDF or DOCX format (max {formatBytes(MAX_RESUME_BYTES)}) and review your details before submitting.
                </p>
              </motion.div>

              {/* Animated Resume Upload Box */}
              <motion.div variants={prefersReduced ? undefined : fieldItemVariants}>
                <input
                  ref={fileInputRef}
                  id="resumeUpload"
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <AnimatePresence mode="wait">
                  {!resumeFile ? (
                    <motion.div
                      key="dropzone"
                      initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: isDraggingFile ? 1.01 : 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.22, ease }}
                      onDragOver={(e) => {
                        e.preventDefault()
                        setIsDraggingFile(true)
                      }}
                      onDragLeave={() => setIsDraggingFile(false)}
                      onDrop={handleDrop}
                    >
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={`w-full rounded-2xl border-2 border-dashed p-8 text-center transition-colors space-y-2 ${
                          isDraggingFile
                            ? "border-[#2563EB] bg-[#EEF3FB]/60"
                            : "border-[#D1D5DB] hover:border-[#2563EB] bg-[#F6F5F1] hover:bg-[#EEF3FB]/40"
                        }`}
                      >
                        <Upload className="w-7 h-7 text-[#2563EB] mx-auto" />
                        <div className="font-display font-semibold text-sm text-[#111318]">
                          Click or drag your resume here (PDF or DOCX)
                        </div>
                        <div className="font-mono-tech text-[11px] text-[#717786]">
                          Maximum file size: 5 MB
                        </div>
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="preview"
                      initial={prefersReduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25, ease }}
                      className="rounded-2xl border border-[#2563EB]/30 bg-[#EEF3FB]/50 p-4 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-white border border-[#E4E4DF] flex items-center justify-center text-[#2563EB] shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display font-semibold text-sm text-[#111318] truncate">
                            {resumeFile.name}
                          </div>
                          <div className="font-mono-tech text-[11px] text-[#525866]">
                            {formatBytes(resumeFile.size)}
                          </div>
                        </div>
                      </div>
                      <motion.button
                        type="button"
                        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3.5 py-1.5 rounded-lg bg-white border border-[#E4E4DF] text-xs font-display font-semibold text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                      >
                        Replace File
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <FieldError message={errors.resume} />
              </motion.div>

              {/* Animated Application Summary */}
              <motion.div
                variants={prefersReduced ? undefined : fieldItemVariants}
                className="rounded-2xl border border-[#E4E4DF] bg-[#F6F5F1] p-5 sm:p-6 space-y-4 text-sm"
              >
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#717786]">
                  Application Summary
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#717786]">Candidate</div>
                    <div className="font-medium text-[#111318]">{personal.fullName}</div>
                    <div className="text-xs text-[#525866]">
                      {personal.email} · {personal.phone}
                    </div>
                    <div className="text-xs text-[#525866]">{personal.currentLocation}</div>
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#717786]">Education</div>
                    <div className="font-medium text-[#111318]">{education.degreeCourse}</div>
                    <div className="text-xs text-[#525866]">
                      {education.highestQualification} · {education.institution} ({education.graduationYear})
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="text-[11px] uppercase tracking-wider text-[#717786]">Skills</div>
                    <div className="text-xs text-[#111318] mt-0.5">
                      {[
                        ...skills.technicalSkills,
                        ...skills.programmingLanguages,
                        ...skills.frameworks,
                        ...skills.tools,
                      ].join(", ")}
                    </div>
                  </div>
                  <div className="sm:col-span-2 space-y-1">
                    <div className="text-[11px] uppercase tracking-wider text-[#717786]">
                      Professional Profiles
                    </div>
                    <div className="text-xs text-[#111318] break-all">
                      <strong>GitHub:</strong> {profiles.githubUrl}
                    </div>
                    <div className="text-xs text-[#111318] break-all">
                      <strong>LinkedIn:</strong> {profiles.linkedinUrl}
                    </div>
                    {profiles.portfolioUrl && (
                      <div className="text-xs text-[#111318] break-all">
                        <strong>Portfolio:</strong> {profiles.portfolioUrl}
                      </div>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <div className="text-[11px] uppercase tracking-wider text-[#717786]">
                      Experience Level
                    </div>
                    <div className="text-xs text-[#111318] capitalize mt-0.5">
                      {experience.experienceLevel}
                      {experience.experienceLevel === "experienced" && experience.totalYears
                        ? ` · ${experience.totalYears} year(s)`
                        : ""}
                      {experience.noticePeriod ? ` · Availability: ${experience.noticePeriod}` : ""}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {submitError && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{submitError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E4E4DF]">
        <motion.button
          type="button"
          whileHover={prefersReduced || step === 1 || submitting ? undefined : { x: -2 }}
          whileTap={prefersReduced || step === 1 || submitting ? undefined : { scale: 0.97 }}
          onClick={handlePrev}
          disabled={step === 1 || submitting}
          className="cta-pill-outline disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </motion.button>

        {step < STEPS.length ? (
          <motion.button
            type="button"
            whileHover={prefersReduced ? undefined : { scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            onClick={handleNext}
            className="cta-pill-dark"
          >
            Next Step
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        ) : (
          <motion.button
            type="submit"
            disabled={submitting}
            whileHover={prefersReduced || submitting ? undefined : { scale: 1.02 }}
            whileTap={prefersReduced || submitting ? undefined : { scale: 0.97 }}
            className="cta-pill-dark disabled:opacity-60 disabled:cursor-wait"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting Application...
              </>
            ) : (
              <>
                Submit Application
                <Send className="w-4 h-4" />
              </>
            )}
          </motion.button>
        )}
      </div>
    </motion.form>
  )
}
