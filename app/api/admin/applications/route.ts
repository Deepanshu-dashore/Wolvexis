import { NextResponse } from "next/server"
import { getAdminSession } from "@/lib/auth/admin-auth"
import { getApplicationsPaginated, updateApplicationDetails, createCertificate, type EditableApplicationFields } from "@/lib/db/repo"
import { sendCandidateOnboardingEmail, sendCertificateEmail } from "@/lib/email/service"

export async function GET(request: Request) {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const page = Number(searchParams.get("page") || "1")
  const limit = Number(searchParams.get("limit") || "10")
  const type = searchParams.get("type") || "all"
  const status = searchParams.get("status") || "all"
  const search = searchParams.get("search") || ""

  const result = await getApplicationsPaginated({
    page: Number.isFinite(page) ? page : 1,
    limit: Number.isFinite(limit) ? limit : 10,
    type,
    status,
    search,
  })

  return NextResponse.json({
    success: true,
    applications: result.applications,
    pagination: result.pagination,
    counts: result.counts,
  })
}

const VALID_STATUSES = [
  "submitted",
  "under_review",
  "interview",
  "accepted",
  "onboarded",
  "in_progress",
  "certificate_issued",
  "rejected",
] as const
const VALID_TYPES = ["job", "internship"] as const

export async function PATCH(request: Request) {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const { id } = body
    if (!id || typeof id !== "string") {
      return NextResponse.json({ error: "Application ID is required." }, { status: 400 })
    }

    const updates: EditableApplicationFields = {}

    if (body.name !== undefined) {
      const cleanName = String(body.name).trim()
      if (!cleanName) {
        return NextResponse.json({ error: "Candidate name cannot be empty." }, { status: 400 })
      }
      updates.name = cleanName
    }

    if (body.email !== undefined) {
      const cleanEmail = String(body.email).trim().toLowerCase()
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return NextResponse.json({ error: "A valid candidate email address is required." }, { status: 400 })
      }
      updates.email = cleanEmail
    }

    if (body.roleTitle !== undefined) {
      const cleanRole = String(body.roleTitle).trim()
      if (!cleanRole) {
        return NextResponse.json({ error: "Role / Track title cannot be empty." }, { status: 400 })
      }
      updates.roleTitle = cleanRole
    }

    if (body.type !== undefined) {
      if (!VALID_TYPES.includes(body.type)) {
        return NextResponse.json({ error: "Application type must be 'internship' or 'job'." }, { status: 400 })
      }
      updates.type = body.type
    }

    if (body.status !== undefined) {
      if (!VALID_STATUSES.includes(body.status)) {
        return NextResponse.json({ error: "Invalid application status value." }, { status: 400 })
      }
      updates.status = body.status
    }

    const optionalStringFields: (keyof EditableApplicationFields)[] = [
      "phone",
      "portfolioUrl",
      "githubUrl",
      "linkedinUrl",
      "resumeUrl",
      "coverLetter",
      "mentorAssigned",
      "internalNotes",
      "internshipId",
      "certificateId",
    ]

    for (const field of optionalStringFields) {
      if (body[field] !== undefined) {
        const value = String(body[field]).trim()
        if (field === "resumeUrl" && !value) {
          return NextResponse.json({ error: "Resume URL cannot be empty." }, { status: 400 })
        }
        ;(updates as Record<string, string>)[field] = value
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No editable application fields were provided." }, { status: 400 })
    }

    const updatedApplication = await updateApplicationDetails(id, updates)
    if (!updatedApplication) {
      return NextResponse.json({ error: "Candidate application not found." }, { status: 404 })
    }

    return NextResponse.json({ success: true, application: updatedApplication })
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
        internshipPeriod,
        mentorName,
        skillsVerified,
        issueDate,
        attachCertificatePdf = true,
      } = body

      if (!candidateName || !candidateEmail || !certificateId || !trackTitle) {
        return NextResponse.json(
          { error: "Candidate name, email, certificate ID, and track title are required." },
          { status: 400 }
        )
      }

      const issuedOnDate =
        issueDate ||
        new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })

      // Persist credential record to MongoDB before dispatching certificate email
      const savedCertificate = await createCertificate({
        certificateId,
        candidateName,
        candidateEmail,
        type: "Internship Completion Certificate",
        trackTitle,
        mentorName: mentorName || "Siddharth Roy (Senior Systems Lead)",
        skillsVerified: skillsVerified || "",
        issuedOn: issuedOnDate,
        status: "Verified Authentic",
      })

      const emailResult = await sendCertificateEmail({
        candidateName,
        candidateEmail,
        certificateId,
        trackTitle,
        internshipPeriod,
        mentorName,
        skillsVerified,
        issueDate: issuedOnDate,
        attachCertificatePdf,
      })

      return NextResponse.json({
        success: emailResult.success,
        certificate: savedCertificate,
        result: emailResult,
        message: `Certificate of Completion [${certificateId}] successfully saved & sent to ${candidateEmail}`,
      })
    }

    // Default: Onboarding email
    const {
      candidateName,
      candidateEmail,
      candidatePhone,
      candidateAddress,
      roleTitle,
      type = "internship",
      internshipId,
      issueDate,
      department,
      startDate,
      endDate,
      duration,
      workMode,
      workLocation,
      workSchedule,
      compensation,
      reportingManager,
      mentorName,
      mentorEmail,
      submissionDeadline,
      joiningLetterUrl,
      attachAutoOfferLetter = true,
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
      candidatePhone,
      candidateAddress,
      roleTitle,
      type,
      internshipId,
      issueDate,
      department,
      startDate,
      endDate,
      duration,
      workMode,
      workLocation,
      workSchedule,
      compensation,
      reportingManager,
      mentorName,
      mentorEmail,
      submissionDeadline,
      joiningLetterUrl,
      attachAutoOfferLetter,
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
