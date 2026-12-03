import { v2 as cloudinary } from "cloudinary"
import { NextRequest, NextResponse } from "next/server"

// Configure Cloudinary from environment variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "jgjaamz1",
  api_key: process.env.CLOUDINARY_API_KEY || "919719748412853",
  api_secret: process.env.CLOUDINARY_API_SECRET || "aZs-DexFAzkI3N3p4675yJ7JFZs",
  secure: true,
})

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file was attached to the request." },
        { status: 400 }
      )
    }

    // Enforce 10MB limit
    const MAX_SIZE = 10 * 1024 * 1024
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, error: "File exceeds the maximum allowable size of 10MB." },
        { status: 400 }
      )
    }

    // Verify allowable extensions / MIME types (PDF, DOC, DOCX)
    const validExtensions = [".pdf", ".doc", ".docx"]
    const lowerName = file.name.toLowerCase()
    const isValid = validExtensions.some((ext) => lowerName.endsWith(ext))

    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          error: "Only PDF, DOC, or DOCX documents are accepted for candidate resumes.",
        },
        { status: 400 }
      )
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const sanitizedBase = lowerName.replace(/\.[^/.]+$/, "").replace(/[^a-z0-9_-]/g, "_")
    const ext = lowerName.slice(lowerName.lastIndexOf("."))
    const isPdf = ext === ".pdf"
    const publicId = isPdf
      ? `resume_${Date.now()}_${sanitizedBase}`
      : `resume_${Date.now()}_${sanitizedBase}${ext}`

    const uploadResult = await new Promise<{ secure_url: string; bytes?: number }>(
      (resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "wolvexis/resumes",
            resource_type: isPdf ? "auto" : "raw",
            public_id: publicId,
          },
          (error, result) => {
            if (error || !result) {
              reject(error || new Error("Failed to receive upload result from Cloudinary."))
            } else {
              resolve(result)
            }
          }
        )
        stream.end(buffer)
      }
    )

    return NextResponse.json({
      success: true,
      url: uploadResult.secure_url,
      fileName: file.name,
      fileSize: file.size,
    })
  } catch (error: any) {
    console.error("[Cloudinary Resume Upload Error]", error)
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Internal server error during resume upload.",
      },
      { status: 500 }
    )
  }
}
