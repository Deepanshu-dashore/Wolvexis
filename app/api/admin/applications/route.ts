import { NextResponse } from "next/server"
import { getAdminSession } from "@/lib/auth/admin-auth"
import { getApplications, updateApplicationStatus } from "@/lib/db/repo"
import { sendCandidateOnboardingEmail, sendCertificateEmail } from "@/lib/email/service"

export async function GET() {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const applications = await getApplications()
  return NextResponse.json({ success: true, applications })
}

export async function PATCH(request: Request) {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id, status, mentorAssigned, internalNotes } = await request.json()
    if (!id || !status) {
      return NextResponse.json({ error: "ID and status are required" }, { status: 400 })
    }

    const updated = await updateApplicationStatus(id, status, mentorAssigned, internalNotes)
    return NextResponse.json({ success: updated })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// Action: Send Onboarding Welcome Email or Certificate of Completion
export async function POST(request: Request) {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { action = "onboarding" } = body

    if (action === "certificate") {
      const {
        candidateName,
        candidateEmail,
        certificateId,
        trackTitle,
        mentorName,
        skillsVerified,
        issueDate,
      } = body

      if (!candidateName || !candidateEmail || !certificateId || !trackTitle) {
        return NextResponse.json(
          { error: "Candidate name, email, certificate ID, and track title are required." },
          { status: 400 }
        )
      }

      const emailResult = await sendCertificateEmail({
        candidateName,
        candidateEmail,
        certificateId,
        trackTitle,
        mentorName,
        skillsVerified,
        issueDate,
      })

      return NextResponse.json({
        success: emailResult.success,
        result: emailResult,
        message: `Certificate of Completion [${certificateId}] successfully sent to ${candidateEmail}`,
      })
    }

    // Default: Onboarding email
    const {
      candidateName,
      candidateEmail,
      roleTitle,
      type = "internship",
      internshipId,
      department,
      startDate,
      endDate,
      duration,
      workMode,
      workSchedule,
      reportingManager,
      mentorName,
      mentorEmail,
      submissionDeadline,
      joiningLetterUrl,
    } = body

    if (!candidateName || !candidateEmail || !roleTitle) {
      return NextResponse.json(
        { error: "Candidate name, email, and role title are required." },
        { status: 400 }
      )
    }

    const emailResult = await sendCandidateOnboardingEmail({
      candidateName,
      candidateEmail,
      roleTitle,
      type,
      internshipId,
      department,
      startDate,
      endDate,
      duration,
      workMode,
      workSchedule,
      reportingManager,
      mentorName,
      mentorEmail,
      submissionDeadline,
      joiningLetterUrl,
    })

    return NextResponse.json({
      success: emailResult.success,
      result: emailResult,
      message: `Onboarding welcome email dispatched to ${candidateEmail}`,
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
