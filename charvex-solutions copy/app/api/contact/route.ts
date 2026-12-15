import { NextResponse } from "next/server"
import { z } from "zod"

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().optional().default(""),
  company: z.string().trim().optional().default(""),
  service: z.string().trim().optional().default(""),
  message: z.string().trim().min(10, "Please provide a brief description of at least 10 characters"),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message || "Invalid form data",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const payload = {
      ...parsed.data,
      receivedAt: new Date().toISOString(),
    }

    // Structured log for downstream hosting log drains / webhook forwarding
    console.info("[Charvex Contact Submission]", JSON.stringify(payload))

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been received by Charvex Global LLP.",
        referenceId: `CG-${Date.now().toString(36).toUpperCase()}`,
      },
      { status: 200 }
    )
  } catch {
    return NextResponse.json(
      { success: false, error: "Unable to process request payload." },
      { status: 400 }
    )
  }
}
