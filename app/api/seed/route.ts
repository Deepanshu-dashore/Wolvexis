import { NextResponse } from "next/server"
import { seedJobsToDatabase } from "@/lib/db/repo"
import { connectToDatabase } from "@/lib/db/mongodb"

export async function POST() {
  try {
    const dbStatus = await connectToDatabase()
    const result = await seedJobsToDatabase()

    return NextResponse.json({
      success: dbStatus.isConnected,
      dbStatus,
      result,
      models: ["Inquiry", "Job", "Application", "MailLog", "Certificate"],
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
    status: dbStatus.isConnected ? "connected" : "disconnected",
    dbStatus,
    models: ["Inquiry", "Job", "Application", "MailLog", "Certificate"],
    message: dbStatus.isConnected
      ? "MongoDB connected. POST to this endpoint to sync collections/indexes and seed initial jobs."
      : "MongoDB not connected. Check MONGODB_URI in .env (ensure <db_username> and <db_password> placeholders are replaced).",
  })
}
