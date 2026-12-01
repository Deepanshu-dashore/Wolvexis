import { NextResponse } from "next/server"
import { findApplicationByReferenceOrEmail } from "@/lib/db/repo"

export const dynamic = "force-dynamic"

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

  const { application, storageMode } = await findApplicationByReferenceOrEmail(id, email)

  if (!application) {
    return NextResponse.json(
      {
        error:
          storageMode === "memory"
            ? "No application found matching this reference ID or email (database currently running in temporary memory fallback mode)."
            : "No application found matching this reference ID or email.",
        storageMode,
      },
      { status: 404 }
    )
  }

  // Return public-safe view (exclude internal recruiter notes)
  return NextResponse.json({
    success: true,
    storageMode,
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
