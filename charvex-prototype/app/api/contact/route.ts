import { NextResponse } from "next/server"
import { z } from "zod"

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().optional().default(""),
  company: z.string().trim().optional().default(""),
  service: z.string().trim().optional().default(""),
  message: z.string().trim().min(10, "Please enter a message of at least 10 characters"),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = schema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message || "Invalid enquiry fields",
        },
        { status: 400 }
      )
    }

    console.info("[Charvex Prototype Enquiry]", JSON.stringify({
      ...parsed.data,
      receivedAt: new Date().toISOString(),
    }))

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry received by Charvex Global LLP.",
        referenceId: `CG-${Date.now().toString(36).toUpperCase()}`,
      },
      { status: 200 }
    )
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload" },
      { status: 400 }
    )
  }
}
