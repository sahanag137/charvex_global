import { NextResponse } from "next/server"
import { getCareerBySlug } from "@/lib/careers-data"
import {
  ALLOWED_RESUME_EXTENSIONS,
  MAX_RESUME_BYTES,
  applicationPayloadSchema,
} from "@/lib/careers-validation"
import {
  checkRateLimit,
  isDuplicateApplication,
  persistApplicationWithResume,
} from "@/lib/careers-store"
import { sendAcknowledgementEmail } from "@/lib/careers-email"

function detectResumeSignature(buffer: Buffer, fileName: string): {
  ext: ".pdf" | ".docx"
  mimeType: string
} | null {
  const lower = fileName.toLowerCase()
  const hasAllowedExt = ALLOWED_RESUME_EXTENSIONS.some((ext) => lower.endsWith(ext))
  if (!hasAllowedExt || buffer.byteLength < 4) return null

  // PDF magic bytes: %PDF
  if (lower.endsWith(".pdf") && buffer.subarray(0, 4).toString("ascii") === "%PDF") {
    return { ext: ".pdf", mimeType: "application/pdf" }
  }

  // DOCX is a ZIP container: PK\x03\x04
  if (
    lower.endsWith(".docx") &&
    buffer[0] === 0x50 &&
    buffer[1] === 0x4b &&
    buffer[2] === 0x03 &&
    buffer[3] === 0x04
  ) {
    return {
      ext: ".docx",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    }
  }

  return null
}

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      "unknown"

    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many application attempts from this network. Please wait a few minutes and try again.",
        },
        { status: 429 }
      )
    }

    const formData = await request.formData()
    const rawPayload = formData.get("payload")
    const resumeEntry = formData.get("resume")

    if (typeof rawPayload !== "string") {
      return NextResponse.json(
        { success: false, error: "Invalid application payload format." },
        { status: 400 }
      )
    }

    let decodedPayload: unknown
    try {
      decodedPayload = JSON.parse(rawPayload)
    } catch {
      return NextResponse.json(
        { success: false, error: "Application JSON payload could not be parsed." },
        { status: 400 }
      )
    }

    const parsed = applicationPayloadSchema.safeParse(decodedPayload)
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message || "Please check your application fields.",
        },
        { status: 400 }
      )
    }

    // Strictly verify selected job against server-side open positions
    const job = getCareerBySlug(parsed.data.jobSlug)
    if (!job) {
      return NextResponse.json(
        {
          success: false,
          error: "The selected position is no longer open or could not be found.",
        },
        { status: 404 }
      )
    }

    if (!(resumeEntry instanceof File)) {
      return NextResponse.json(
        { success: false, error: "Please attach your resume in PDF or DOCX format." },
        { status: 400 }
      )
    }

    if (resumeEntry.size === 0 || resumeEntry.size > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { success: false, error: "Resume file must be non-empty and 5 MB or smaller." },
        { status: 400 }
      )
    }

    const resumeBuffer = Buffer.from(await resumeEntry.arrayBuffer())
    const detected = detectResumeSignature(resumeBuffer, resumeEntry.name)
    if (!detected) {
      return NextResponse.json(
        {
          success: false,
          error: "Uploaded file content does not match a valid PDF or DOCX document.",
        },
        { status: 400 }
      )
    }

    if (await isDuplicateApplication(parsed.data.personal.email, job.id)) {
      return NextResponse.json(
        {
          success: false,
          error: "We recently received an application from this email address for this role. Please wait before resubmitting.",
        },
        { status: 409 }
      )
    }

    const record = await persistApplicationWithResume({
      job,
      payload: parsed.data,
      resumeBuffer,
      resumeFileName: resumeEntry.name,
      resumeMimeType: detected.mimeType,
      resumeExt: detected.ext,
    })

    const emailResult = await sendAcknowledgementEmail({
      candidateName: record.candidate.fullName,
      candidateEmail: record.candidate.email,
      applicationId: record.applicationId,
      jobTitle: record.jobTitle,
      submittedAt: record.submittedAt,
    })

    return NextResponse.json(
      {
        success: true,
        applicationId: record.applicationId,
        jobId: record.jobId,
        jobTitle: record.jobTitle,
        submittedAt: record.submittedAt,
        emailSent: emailResult.sent,
        emailNote: emailResult.note,
      },
      { status: 201 }
    )
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to persist your application right now. Please try again later or email hr@charvexglobal.com.",
      },
      { status: 500 }
    )
  }
}
