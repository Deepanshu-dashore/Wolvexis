import { NextResponse } from "next/server"
import { getAdminSession } from "@/lib/auth/admin-auth"
import { EMAIL_CONFIG } from "@/lib/email/client"
import {
  sendAdminComposedEmail,
  getResendMailInfo,
  AdminComposeAttachment,
} from "@/lib/email/service"
import { createMailLog, getMailLogById, getMailLogs } from "@/lib/db/repo"

const SENDER_OPTIONS = [
  { key: "from", label: "General", value: EMAIL_CONFIG.from },
  { key: "internships", label: "Internships", value: EMAIL_CONFIG.internships },
  { key: "careers", label: "Careers", value: EMAIL_CONFIG.careers },
  { key: "support", label: "Support", value: EMAIL_CONFIG.support },
  { key: "billing", label: "Billing", value: EMAIL_CONFIG.billing },
  { key: "privacy", label: "Privacy Desk", value: EMAIL_CONFIG.privacy },
  { key: "noReply", label: "No-Reply", value: EMAIL_CONFIG.noReply },
]

const MAX_TOTAL_ATTACHMENT_BYTES = 20 * 1024 * 1024 // 20 MB
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function parseEmailList(raw: unknown): string[] {
  if (!raw) return []
  const list = Array.isArray(raw)
    ? raw.map(String)
    : String(raw)
        .split(/[,;\n]+/)
        .map((s) => s.trim())
  return list.map((e) => e.trim()).filter(Boolean)
}

function resolveSender(fromOrKey: unknown): string {
  const input = typeof fromOrKey === "string" ? fromOrKey.trim() : ""
  if (!input) return EMAIL_CONFIG.from
  const byKey = SENDER_OPTIONS.find((opt) => opt.key === input || opt.value === input)
  return byKey ? byKey.value : EMAIL_CONFIG.from
}

export async function GET(request: Request) {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")?.trim()

  if (id) {
    const mail = await getMailLogById(id)
    const targetResendId = mail?.resendId || id
    let resendInfo = null
    let resendError: string | undefined

    if (targetResendId && !targetResendId.startsWith("mail-")) {
      const lookup = await getResendMailInfo(targetResendId)
      if (lookup.success && lookup.data) {
        resendInfo = lookup.data
      } else {
        resendError = lookup.error
      }
    }

    if (!mail && !resendInfo) {
      return NextResponse.json(
        { success: false, error: resendError || "Mail record not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      resendConfigured: Boolean(process.env.RESEND_API_KEY),
      mail,
      resendInfo,
      resendError,
    })
  }

  const mailLogs = await getMailLogs(50)
  const stats = {
    total: mailLogs.length,
    sent: mailLogs.filter((m) => m.status === "sent").length,
    failed: mailLogs.filter((m) => m.status === "failed").length,
    withAttachments: mailLogs.filter((m) => m.attachments.length > 0).length,
  }

  return NextResponse.json({
    success: true,
    resendConfigured: Boolean(process.env.RESEND_API_KEY),
    senders: SENDER_OPTIONS,
    stats,
    mailLogs,
  })
}

export async function POST(request: Request) {
  const session = await getAdminSession()
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const contentType = request.headers.get("content-type") || ""

    let fromRaw = ""
    let toList: string[] = []
    let ccList: string[] = []
    let bccList: string[] = []
    let replyTo = ""
    let subject = ""
    let message = ""
    const attachments: AdminComposeAttachment[] = []

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData()
      fromRaw = String(formData.get("from") || "")
      toList = parseEmailList(formData.get("to"))
      ccList = parseEmailList(formData.get("cc"))
      bccList = parseEmailList(formData.get("bcc"))
      replyTo = String(formData.get("replyTo") || "").trim()
      subject = String(formData.get("subject") || "").trim()
      message = String(formData.get("message") || "").trim()

      const files = formData.getAll("attachments")
      let totalSize = 0
      for (const entry of files) {
        if (entry instanceof File && entry.size > 0) {
          totalSize += entry.size
          if (totalSize > MAX_TOTAL_ATTACHMENT_BYTES) {
            return NextResponse.json(
              { error: "Total attachment size exceeds 20 MB limit." },
              { status: 400 }
            )
          }
          const arrayBuffer = await entry.arrayBuffer()
          attachments.push({
            filename: entry.name || "attachment",
            content: Buffer.from(arrayBuffer),
            contentType: entry.type || undefined,
          })
        }
      }
    } else {
      const body = await request.json()
      fromRaw = body.from || ""
      toList = parseEmailList(body.to)
      ccList = parseEmailList(body.cc)
      bccList = parseEmailList(body.bcc)
      replyTo = typeof body.replyTo === "string" ? body.replyTo.trim() : ""
      subject = typeof body.subject === "string" ? body.subject.trim() : ""
      message = typeof body.message === "string" ? body.message.trim() : ""

      if (Array.isArray(body.attachments)) {
        let totalSize = 0
        for (const item of body.attachments) {
          if (item?.filename && item?.contentBase64) {
            const buf = Buffer.from(String(item.contentBase64), "base64")
            totalSize += buf.length
            if (totalSize > MAX_TOTAL_ATTACHMENT_BYTES) {
              return NextResponse.json(
                { error: "Total attachment size exceeds 20 MB limit." },
                { status: 400 }
              )
            }
            attachments.push({
              filename: String(item.filename),
              content: buf,
              contentType: item.contentType ? String(item.contentType) : undefined,
            })
          }
        }
      }
    }

    if (toList.length === 0) {
      return NextResponse.json({ error: "At least one recipient email is required." }, { status: 400 })
    }

    const allRecipients = [...toList, ...ccList, ...bccList]
    const invalidEmail = allRecipients.find((email) => !EMAIL_REGEX.test(email))
    if (invalidEmail) {
      return NextResponse.json({ error: `Invalid email address: ${invalidEmail}` }, { status: 400 })
    }

    if (replyTo && !EMAIL_REGEX.test(replyTo)) {
      return NextResponse.json({ error: `Invalid Reply-To email: ${replyTo}` }, { status: 400 })
    }

    if (!subject) {
      return NextResponse.json({ error: "Email subject is required." }, { status: 400 })
    }

    if (!message) {
      return NextResponse.json({ error: "Email message body is required." }, { status: 400 })
    }

    const resolvedFrom = resolveSender(fromRaw)
    const dispatch = await sendAdminComposedEmail({
      from: resolvedFrom,
      to: toList,
      cc: ccList,
      bcc: bccList,
      replyTo: replyTo || undefined,
      subject,
      message,
      attachments,
    })

    const savedLog = await createMailLog({
      resendId: dispatch.id,
      from: resolvedFrom,
      to: toList,
      cc: ccList,
      bcc: bccList,
      replyTo: replyTo || undefined,
      subject,
      bodyPreview: message.slice(0, 500),
      attachments: attachments.map((a) => ({
        filename: a.filename,
        size: a.content.length,
        contentType: a.contentType,
      })),
      status: dispatch.success ? "sent" : "failed",
      error: dispatch.error,
      sentBy: session.email,
    })

    if (!dispatch.success) {
      return NextResponse.json(
        {
          success: false,
          error: dispatch.error || "Failed to send email.",
          mail: savedLog,
        },
        { status: 502 }
      )
    }

    return NextResponse.json({
      success: true,
      resendId: dispatch.id,
      status: "sent",
      mail: savedLog,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to send email"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
