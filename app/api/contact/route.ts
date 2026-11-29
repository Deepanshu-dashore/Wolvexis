import { NextResponse } from "next/server"
import { sendContactInquiry } from "@/lib/email/service"
import { createInquiry } from "@/lib/db/repo"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, company, service, budget, message } = body

    // Validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      )
    }

    if (!email || typeof email !== "string" || !email.includes("@") || !email.includes(".")) {
      return NextResponse.json(
        { error: "Please provide a valid work email address." },
        { status: 400 }
      )
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Please describe your project or operational requirements in at least 10 characters." },
        { status: 400 }
      )
    }

    // Generate a unique reference ID for Wolvexis tracking
    const referenceId = `WVX-${Date.now().toString(36).toUpperCase()}`

    console.info(`[Wolvexis RFQ Received] ID: ${referenceId}`, {
      name,
      email,
      company: company || "N/A",
      service: service || "General Enterprise Inquiry",
      budget: budget || "Not specified",
      receivedAt: new Date().toISOString(),
    })

    // Save inquiry to MongoDB database / repository
    await createInquiry({
      referenceId,
      name,
      email,
      company: company || "",
      service: service || "General Enterprise Inquiry",
      budget: budget || "",
      message,
      status: "new",
    })

    // Dispatch email notifications via Resend
    const emailResult = await sendContactInquiry({
      name,
      email,
      company,
      service,
      budget,
      message,
      referenceId,
      submittedAt: new Date().toUTCString(),
    })

    return NextResponse.json({
      success: true,
      referenceId,
      emailSent: emailResult.internalSent,
      message: "Your inquiry has been received by the Wolvexis Technologies engineering team. We typically respond within 1 business day.",
    })
  } catch (error) {
    console.error("[Contact API Error]", error)
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your inquiry. Please try again or email us directly." },
      { status: 500 }
    )
  }
}
