import { NextResponse } from "next/server"
import { getAdminSession } from "@/lib/auth/admin-auth"
import { EMAIL_CONFIG } from "@/lib/email/client"
import {
  sendAdminComposedEmail,
  getResendMailInfo,
  listResendSentEmails,
  AdminComposeAttachment,
} from "@/lib/email/service"
import { createMailLog, getMailLogById, getMailLogs } from "@/lib/db/repo"

const SENDER_OPTIONS = [
  { key: "from", label: "General", value: EMAIL_CONFIG.from },
  { key: "hr", label: "HR", value: EMAIL_CONFIG.hr },
  { key: "cfo", label: "CFO", value: EMAIL_CONFIG.cfo },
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

  const localLogs = await getMailLogs(50)
  const resendListResult = await listResendSentEmails(30)

  const resendById = new Map<string, any>()
  if (resendListResult.success && Array.isArray(resendListResult.data)) {
    for (const item of resendListResult.data) {
      if (item?.id) resendById.set(item.id, item)
    }
  }

  const seenResendIds = new Set<string>()
  const mergedLogs = localLogs.map((log) => {
    const live = log.resendId ? resendById.get(log.resendId) : undefined
    if (log.resendId) seenResendIds.add(log.resendId)
    return {
      ...log,
      lastEvent: live?.last_event || (log.status === "sent" ? "sent" : "failed"),
      source: "console",
    }
  })

  if (resendListResult.success && Array.isArray(resendListResult.data)) {
    for (const item of resendListResult.data) {
      if (!item?.id || seenResendIds.has(item.id)) continue
      const isFailed = item.last_event === "bounced" || item.last_event === "failed"
      mergedLogs.push({
        _id: item.id,
        resendId: item.id,
        from: item.from || EMAIL_CONFIG.from,
        to: Array.isArray(item.to) ? item.to : [],
        cc: Array.isArray(item.cc) ? item.cc : [],
        bcc: Array.isArray(item.bcc) ? item.bcc : [],
        replyTo: Array.isArray(item.reply_to) ? item.reply_to[0] : undefined,
        subject: item.subject || "(no subject)",
        bodyPreview: `Dispatched via Resend (${item.last_event || "sent"})`,
        attachments: [],
        status: isFailed ? "failed" : "sent",
        lastEvent: item.last_event || "sent",
        source: "resend",
        createdAt: item.created_at || new Date().toISOString(),
        updatedAt: item.created_at || new Date().toISOString(),
      })
    }
  }

  mergedLogs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const stats = {
    total: mergedLogs.length,
    sent: mergedLogs.filter((m) => m.status === "sent").length,
    failed: mergedLogs.filter((m) => m.status === "failed").length,
    withAttachments: mergedLogs.filter((m) => m.attachments.length > 0).length,
  }

  return NextResponse.json({
    success: true,
    resendConfigured: Boolean(process.env.RESEND_API_KEY),
    senders: SENDER_OPTIONS,
    stats,
    mailLogs: mergedLogs,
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
