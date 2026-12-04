import { NextResponse } from "next/server"
import { getAdminSession } from "@/lib/auth/admin-auth"
import { createCertificate } from "@/lib/db/repo"
import {
  generateInternshipCertificatePdf,
  InternshipCertificateData,
} from "@/lib/pdf/internship-certificate"

export const runtime = "nodejs"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const data: InternshipCertificateData = {
      certificateId: searchParams.get("certificateId") || "WVX-2026-INT-0001",
      candidateName: searchParams.get("name") || "Candidate Name",
      trackTitle: searchParams.get("trackTitle") || "Full-Stack Developer Internship",
      internshipPeriod:
        searchParams.get("period") || "02 September 2026 to 02 October 2026",
      issueDate:
        searchParams.get("issueDate") ||
        new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
    }

    const pdfBytes = await generateInternshipCertificatePdf(data)
    const sanitizedName = data.candidateName.replace(/[^a-zA-Z0-9]/g, "_")
    const filename = `Wolvexis_Certificate_${sanitizedName}.pdf`

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${filename}"`,
        "Cache-Control": "no-store, max-age=0",
      },
    })
  } catch (err: any) {
    console.error("Error generating certificate PDF:", err)
    return NextResponse.json(
      { error: err.message || "Failed to generate internship certificate PDF." },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const pdfBytes = await generateInternshipCertificatePdf(body)

    if (body.registerInDb && body.candidateEmail && body.certificateId) {
      const session = await getAdminSession()
      if (session.authenticated) {
        await createCertificate({
          certificateId: body.certificateId,
          candidateName: body.candidateName,
          candidateEmail: body.candidateEmail,
          type: "Internship Completion Certificate",
          trackTitle: body.trackTitle || "Full-Stack Developer Internship",
          mentorName: body.mentorName || "Siddharth Roy (Senior Systems Lead)",
          issuedOn:
            body.issueDate ||
            new Date().toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            }),
          status: "Verified Authentic",
        })
      }
    }

    const sanitizedName = (body.candidateName || "Candidate").replace(
      /[^a-zA-Z0-9]/g,
      "_"
    )
    const filename = `Wolvexis_Certificate_${sanitizedName}.pdf`

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    })
  } catch (err: any) {
    console.error("Error generating certificate PDF via POST:", err)
    return NextResponse.json(
      { error: err.message || "Failed to generate internship certificate PDF." },
      { status: 500 }
    )
  }
}
