import { NextResponse } from "next/server"
import mongoose from "mongoose"
import { getAdminSession } from "@/lib/auth/admin-auth"
import { connectToDatabase } from "@/lib/db/mongodb"
import { seedJobsToDatabase } from "@/lib/db/repo"
import Inquiry from "@/lib/db/models/inquiry"
import Job from "@/lib/db/models/job"
import Application from "@/lib/db/models/application"
import MailLog from "@/lib/db/models/mail-log"
import Certificate from "@/lib/db/models/certificate"

export const dynamic = "force-dynamic"

async function getDatabaseDiagnostics() {
  const start = Date.now()
  const dbStatus = await connectToDatabase()
  const latencyMs = Date.now() - start

  if (!dbStatus.isConnected) {
    return {
      ...dbStatus,
      latencyMs,
      databaseName: null,
      collections: null,
    }
  }

  try {
    const [inquiries, jobs, applications, mailLogs, certificates, existingCollections] =
      await Promise.all([
        Inquiry.countDocuments(),
        Job.countDocuments(),
        Application.countDocuments(),
        MailLog.countDocuments(),
        Certificate.countDocuments(),
        mongoose.connection.db?.listCollections().toArray() || Promise.resolve([]),
      ])

    return {
      isConnected: true,
      isPlaceholder: false,
      latencyMs,
      databaseName: mongoose.connection.name || "wolvexis",
      collectionNames: existingCollections.map((c) => c.name),
      collections: {
        inquiries,
        jobs,
        applications,
        mailLogs,
        certificates,
      },
    }
  } catch (err: any) {
    return {
      isConnected: false,
      isPlaceholder: false,
      latencyMs,
      error: err?.message || "Failed to inspect database collections",
      databaseName: null,
      collections: null,
    }
  }
}

export async function GET() {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const diagnostics = await getDatabaseDiagnostics()
  return NextResponse.json({
    success: diagnostics.isConnected,
    checkedAt: new Date().toISOString(),
    ...diagnostics,
  })
}

export async function POST() {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const seedResult = await seedJobsToDatabase()
  const diagnostics = await getDatabaseDiagnostics()

  return NextResponse.json({
    success: diagnostics.isConnected,
    checkedAt: new Date().toISOString(),
    seedResult,
    ...diagnostics,
  })
}
