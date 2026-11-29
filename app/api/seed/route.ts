import { NextResponse } from "next/server"
import { seedJobsToDatabase } from "@/lib/db/repo"
import { connectToDatabase } from "@/lib/db/mongodb"

export async function POST() {
  try {
    const dbStatus = await connectToDatabase()
    const result = await seedJobsToDatabase()

    return NextResponse.json({
      success: true,
      dbStatus,
      result,
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to seed database" },
      { status: 500 }
    )
  }
}

export async function GET() {
  const dbStatus = await connectToDatabase()
  return NextResponse.json({
    status: "ok",
    dbStatus,
    message: "POST to this endpoint to seed initial jobs and internships.",
  })
}
