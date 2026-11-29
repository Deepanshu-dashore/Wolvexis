import { NextResponse } from "next/server"
import { getJobs } from "@/lib/db/repo"

export async function GET() {
  try {
    const jobs = await getJobs(true)
    return NextResponse.json({ success: true, jobs })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
