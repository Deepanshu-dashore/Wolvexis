import { NextResponse } from "next/server"
import { generateOfferLetterPdf, OfferLetterData } from "@/lib/pdf/offer-letter"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const data: OfferLetterData = {
      referenceId: searchParams.get("referenceId") || "WOL-INT-2026-001",
      issueDate: searchParams.get("issueDate") || undefined,
      candidateName: searchParams.get("name") || "Candidate Name",
      candidateAddress: searchParams.get("address") || "Indore, Madhya Pradesh, India",
      candidateEmail: searchParams.get("email") || "candidate@example.com",
      candidatePhone: searchParams.get("phone") || "+91 98765 43210",
      roleTitle: searchParams.get("role") || "Software Engineer Intern",
      startDate: searchParams.get("startDate") || "Monday, Coordinated with Lead",
      endDate: searchParams.get("endDate") || "3 Months from Joining",
      duration: searchParams.get("duration") || "12 Weeks (3 Months)",
      workMode: searchParams.get("workMode") || "Remote [India]",
      workLocation: searchParams.get("workLocation") || "Remote / Indore Engineering Hub",
      compensation: searchParams.get("compensation") || "Unpaid Practical Mentorship Track",
      submissionDeadline: searchParams.get("deadline") || "Within 3 business days",
    }

    const pdfBytes = await generateOfferLetterPdf(data)

    const sanitizedName = data.candidateName.replace(/[^a-zA-Z0-9]/g, "_")
    const filename = `Wolvexis_Offer_Letter_${sanitizedName}.pdf`

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${filename}"`,
        "Cache-Control": "no-store, max-age=0",
      },
    })
  } catch (err: any) {
    console.error("Error generating offer letter:", err)
    return NextResponse.json(
      { error: err.message || "Failed to generate offer letter." },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const pdfBytes = await generateOfferLetterPdf(body)

    const sanitizedName = (body.candidateName || "Candidate").replace(/[^a-zA-Z0-9]/g, "_")
    const filename = `Wolvexis_Offer_Letter_${sanitizedName}.pdf`

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    })
  } catch (err: any) {
    console.error("Error generating offer letter via POST:", err)
    return NextResponse.json(
      { error: err.message || "Failed to generate offer letter." },
      { status: 500 }
    )
  }
}
