import { z } from "zod"

export const MAX_RESUME_BYTES = 5 * 1024 * 1024 // 5 MB
export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".docx"] as const
export const ALLOWED_RESUME_MIME_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const

const requiredUrlSchema = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} URL is required`)
    .refine(
      (value) => {
        try {
          const parsed = new URL(value)
          return parsed.protocol === "https:" || parsed.protocol === "http:"
        } catch {
          return false
        }
      },
      { message: `Please enter a valid ${label} URL starting with https:// or http://` }
    )

const optionalUrlSchema = z
  .string()
  .trim()
  .refine(
    (value) => {
      if (!value) return true
      try {
        const parsed = new URL(value)
        return parsed.protocol === "https:" || parsed.protocol === "http:"
      } catch {
        return false
      }
    },
    { message: "Please enter a valid URL starting with https:// or http://" }
  )

export const personalInfoSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters").max(120),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address").max(160),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(24)
    .regex(/^[+\d\s\-()]+$/, "Phone number contains invalid characters"),
  currentLocation: z.string().trim().min(2, "Please enter your current city / location").max(120),
})

export const educationSchema = z.object({
  highestQualification: z.string().trim().min(2, "Please select or enter your qualification").max(120),
  degreeCourse: z.string().trim().min(2, "Please enter your degree or course").max(160),
  institution: z.string().trim().min(2, "Please enter your college or university").max(200),
  graduationYear: z
    .string()
    .trim()
    .regex(/^(19|20)\d{2}$/, "Please enter a valid 4-digit graduation year"),
  academicDetails: z.string().trim().max(400).optional().default(""),
})

export const skillsSchema = z.object({
  technicalSkills: z.array(z.string().trim().min(1).max(60)).min(1, "Add at least one technical skill").max(30),
  programmingLanguages: z.array(z.string().trim().min(1).max(60)).max(20).default([]),
  frameworks: z.array(z.string().trim().min(1).max(60)).max(20).default([]),
  tools: z.array(z.string().trim().min(1).max(60)).max(20).default([]),
  certifications: z.string().trim().max(500).optional().default(""),
})

export const experienceSchema = z.object({
  experienceLevel: z.enum(["fresher", "experienced"]),
  totalYears: z.string().trim().max(30).optional().default("0"),
  previousRole: z.string().trim().max(160).optional().default(""),
  internshipExperience: z.string().trim().max(600).optional().default(""),
  projectExperience: z
    .string()
    .trim()
    .min(10, "Briefly describe at least one relevant project or academic work")
    .max(1200),
  noticePeriod: z.string().trim().max(80).optional().default(""),
})

export const profilesSchema = z.object({
  githubUrl: requiredUrlSchema("GitHub Profile"),
  linkedinUrl: requiredUrlSchema("LinkedIn Profile"),
  portfolioUrl: optionalUrlSchema.optional().default(""),
})

export const applicationPayloadSchema = z.object({
  jobSlug: z.string().trim().min(1, "Missing job selection"),
  personal: personalInfoSchema,
  education: educationSchema,
  skills: skillsSchema,
  experience: experienceSchema,
  profiles: profilesSchema,
})

export type ApplicationPayload = z.infer<typeof applicationPayloadSchema>

export function validateResumeFileClient(file: File | null): string | null {
  if (!file) {
    return "Please attach your resume in PDF or DOCX format."
  }

  const lowerName = file.name.toLowerCase()
  const hasAllowedExt = ALLOWED_RESUME_EXTENSIONS.some((ext) => lowerName.endsWith(ext))
  if (!hasAllowedExt) {
    return "Only PDF (.pdf) and Word (.docx) files are accepted."
  }

  if (file.size === 0) {
    return "The selected file appears to be empty."
  }

  if (file.size > MAX_RESUME_BYTES) {
    return "Resume must be 5 MB or smaller."
  }

  return null
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}
