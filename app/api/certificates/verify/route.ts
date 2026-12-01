import { NextResponse } from "next/server"
import { findCertificateById } from "@/lib/db/repo"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")?.trim()

  if (!id) {
    return NextResponse.json(
      { error: "Please provide a Certificate Identification Code." },
      { status: 400 }
    )
  }

  const { certificate, storageMode } = await findCertificateById(id)

  if (!certificate) {
    return NextResponse.json(
      { found: false, storageMode, error: "Certificate ID not found in registry." },
      { status: 404 }
    )
  }

  return NextResponse.json({
    found: true,
    storageMode,
    certificate: {
      id: certificate.certificateId,
      name: certificate.candidateName,
      type: certificate.type,
      track: certificate.trackTitle,
      issuedOn: certificate.issuedOn,
      status: certificate.status,
      lead: certificate.mentorName,
      skillsVerified: certificate.skillsVerified,
    },
  })
}
