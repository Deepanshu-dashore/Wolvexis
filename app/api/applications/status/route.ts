import { NextResponse } from "next/server"
import { getApplications } from "@/lib/db/repo"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")?.trim()
  const email = searchParams.get("email")?.trim().toLowerCase()

  if (!id && !email) {
    return NextResponse.json(
      { error: "Please provide your Application Reference ID or email address." },
      { status: 400 }
    )
  }

  const applications = await getApplications()
  const application = applications.find((a) => {
    if (id && a.referenceId.toLowerCase() === id.toLowerCase()) return true
    if (id && a._id === id) return true
    if (email && a.email.toLowerCase() === email) return true
    return false
  })

  if (!application) {
    return NextResponse.json(
      { error: "No application found matching this reference ID or email." },
      { status: 404 }
    )
  }

  // Return public-safe view (exclude internal recruiter notes)
  return NextResponse.json({
    success: true,
    application: {
      referenceId: application.referenceId,
      roleTitle: application.roleTitle,
      type: application.type,
      name: application.name,
      email: application.email,
      status: application.status,
      appliedAt: application.createdAt,
      updatedAt: application.updatedAt,
      mentorAssigned: application.mentorAssigned,
    },
  })
}
