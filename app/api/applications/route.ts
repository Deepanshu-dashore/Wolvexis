import { NextResponse } from "next/server"
import { createApplication } from "@/lib/db/repo"
import { sendCandidateApplicationEmails } from "@/lib/email/service"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      roleTitle,
      type = "internship",
      jobId,
      name,
      email,
      phone,
      portfolioUrl,
      githubUrl,
      linkedinUrl,
      resumeUrl,
      coverLetter,
    } = body

    // Validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 })
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
    }

    if (!resumeUrl || typeof resumeUrl !== "string" || resumeUrl.trim().length === 0) {
      return NextResponse.json({ error: "Please provide a link to your resume or portfolio (Google Drive, LinkedIn, or portfolio link)." }, { status: 400 })
    }

    const referenceId = `WVX-APP-${Date.now().toString(36).toUpperCase()}`

    // 1. Save application to MongoDB
    const application = await createApplication({
      referenceId,
      jobId: jobId || "",
      roleTitle: roleTitle || "Engineering Application",
      type: type === "job" ? "job" : "internship",
      name,
      email,
      phone: phone || "",
      portfolioUrl: portfolioUrl || "",
      githubUrl: githubUrl || "",
      linkedinUrl: linkedinUrl || "",
      resumeUrl,
      coverLetter: coverLetter || "",
      status: "submitted",
    })

    // 2. Dispatch automated candidate confirmation & recruiter alert emails
    const emailResult = await sendCandidateApplicationEmails({
      name,
      email,
      phone,
      roleTitle: roleTitle || "Engineering Application",
      type: type === "job" ? "job" : "internship",
      referenceId,
      portfolioUrl,
      githubUrl,
      linkedinUrl,
      resumeUrl,
      coverLetter,
      appliedAt: new Date().toUTCString(),
    })

    return NextResponse.json({
      success: true,
      referenceId,
      application,
      emailResult,
      message: "Application submitted successfully! A confirmation email has been dispatched to your inbox.",
    })
  } catch (error: any) {
    console.error("[Application API Error]", error)
    return NextResponse.json(
      { error: error.message || "Failed to submit application. Please try again." },
      { status: 500 }
    )
  }
}
