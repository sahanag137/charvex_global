import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import crypto from "node:crypto"
import type { CareerPosition } from "@/lib/careers-data"
import type { ApplicationPayload } from "@/lib/careers-validation"

export interface StoredApplicationRecord {
  applicationId: string
  jobId: string
  jobSlug: string
  jobTitle: string
  employmentType: CareerPosition["employmentType"]
  department: string
  submittedAt: string
  status: "received"
  candidate: ApplicationPayload["personal"]
  education: ApplicationPayload["education"]
  skills: ApplicationPayload["skills"]
  experience: ApplicationPayload["experience"]
  profiles: ApplicationPayload["profiles"]
  resume: {
    originalFileName: string
    storageKey: string
    mimeType: string
    sizeBytes: number
    sha256: string
  }
}

interface RateLimitBucket {
  count: number
  windowStart: number
}

const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX_REQUESTS = 10
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000

const rateBuckets = new Map<string, RateLimitBucket>()

export function checkRateLimit(clientKey: string): boolean {
  const now = Date.now()
  const existing = rateBuckets.get(clientKey)

  if (!existing || now - existing.windowStart > RATE_WINDOW_MS) {
    rateBuckets.set(clientKey, { count: 1, windowStart: now })
    return true
  }

  if (existing.count >= RATE_MAX_REQUESTS) {
    return false
  }

  existing.count += 1
  return true
}

function getStorageRoot(): string {
  const customDir = process.env.CAREERS_STORAGE_DIR?.trim()
  if (customDir) {
    return path.resolve(customDir)
  }
  return path.join(process.cwd(), "data")
}

function getApplicationsFilePath(): string {
  return path.join(getStorageRoot(), "applications.json")
}

function getResumesDirectoryPath(): string {
  return path.join(getStorageRoot(), "resumes")
}

async function readExistingApplications(): Promise<StoredApplicationRecord[]> {
  const filePath = getApplicationsFilePath()
  try {
    const raw = await readFile(filePath, "utf8")
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as StoredApplicationRecord[]) : []
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code
    if (code === "ENOENT") {
      return []
    }
    throw err
  }
}

export async function isDuplicateApplication(email: string, jobId: string): Promise<boolean> {
  const normalizedEmail = email.trim().toLowerCase()
  const now = Date.now()
  const existing = await readExistingApplications()

  return existing.some((record) => {
    if (record.jobId !== jobId) return false
    if (record.candidate.email.trim().toLowerCase() !== normalizedEmail) return false
    const submittedMs = Date.parse(record.submittedAt)
    return Number.isFinite(submittedMs) && now - submittedMs < DUPLICATE_WINDOW_MS
  })
}

export function generateApplicationId(existing: StoredApplicationRecord[], now = new Date()): string {
  const year = now.getUTCFullYear()
  const prefix = `CHX-${year}-`
  let maxSeq = 0

  for (const record of existing) {
    if (record.applicationId.startsWith(prefix)) {
      const seqPart = Number.parseInt(record.applicationId.slice(prefix.length), 10)
      if (Number.isFinite(seqPart) && seqPart > maxSeq) {
        maxSeq = seqPart
      }
    }
  }

  const nextSeq = String(maxSeq + 1).padStart(5, "0")
  return `${prefix}${nextSeq}`
}

export async function persistApplicationWithResume(params: {
  job: CareerPosition
  payload: ApplicationPayload
  resumeBuffer: Buffer
  resumeFileName: string
  resumeMimeType: string
  resumeExt: ".pdf" | ".docx"
}): Promise<StoredApplicationRecord> {
  const storageRoot = getStorageRoot()
  const resumesDir = getResumesDirectoryPath()
  const appsFile = getApplicationsFilePath()

  await mkdir(resumesDir, { recursive: true })
  await mkdir(storageRoot, { recursive: true })

  const existing = await readExistingApplications()
  const now = new Date()
  const applicationId = generateApplicationId(existing, now)

  const sha256 = crypto.createHash("sha256").update(params.resumeBuffer).digest("hex")
  const storageKey = `${applicationId}-${crypto.randomBytes(6).toString("hex")}${params.resumeExt}`
  const resumeAbsolutePath = path.join(resumesDir, storageKey)

  await writeFile(resumeAbsolutePath, params.resumeBuffer)

  const safeOriginalName = path.basename(params.resumeFileName).replace(/[^\w.\- ()]/g, "_").slice(0, 140)

  const record: StoredApplicationRecord = {
    applicationId,
    jobId: params.job.id,
    jobSlug: params.job.slug,
    jobTitle: params.job.title,
    employmentType: params.job.employmentType,
    department: params.job.department,
    submittedAt: now.toISOString(),
    status: "received",
    candidate: params.payload.personal,
    education: params.payload.education,
    skills: params.payload.skills,
    experience: params.payload.experience,
    profiles: params.payload.profiles,
    resume: {
      originalFileName: safeOriginalName,
      storageKey,
      mimeType: params.resumeMimeType,
      sizeBytes: params.resumeBuffer.byteLength,
      sha256,
    },
  }

  existing.push(record)
  await writeFile(appsFile, JSON.stringify(existing, null, 2), "utf8")

  // Optional forwarding webhook for external ATS/database synchronization
  const webhookUrl = process.env.CAREERS_DATABASE_WEBHOOK_URL?.trim()
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.CAREERS_WEBHOOK_SECRET
            ? { "X-Charvex-Signature": process.env.CAREERS_WEBHOOK_SECRET }
            : {}),
        },
        body: JSON.stringify(record),
      })
    } catch {
      // Do not fail persistence if optional downstream webhook is temporarily unreachable
    }
  }

  return record
}
