import { NextResponse } from "next/server"
import { getAdminSession } from "@/lib/auth/admin-auth"
import { getInquiries, updateInquiryStatus } from "@/lib/db/repo"

export async function GET() {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const inquiries = await getInquiries()
  return NextResponse.json({ success: true, inquiries })
}

export async function PATCH(request: Request) {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id, status, notes } = await request.json()
    if (!id || !status) {
      return NextResponse.json({ error: "ID and status are required" }, { status: 400 })
    }

    const updated = await updateInquiryStatus(id, status, notes)
    return NextResponse.json({ success: updated })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
