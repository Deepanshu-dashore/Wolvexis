import { resend, EMAIL_CONFIG } from "@/lib/email/client"
import {
  ContactEmailPayload,
  CandidateApplicationEmailPayload,
  OnboardingEmailPayload,
  CertificateEmailPayload,
  renderInternalInquiryEmail,
  renderClientAcknowledgmentEmail,
  renderApplicationReceivedEmail,
  renderInternalApplicationAlertEmail,
  renderOnboardingEmail,
  renderCertificateCompletionEmail,
  renderAdminCustomEmail,
} from "@/lib/email/templates"
import { generateOfferLetterPdf } from "@/lib/pdf/offer-letter"
import { generateInternshipCertificatePdf } from "@/lib/pdf/internship-certificate"

export interface SendInquiryResult {
  internalSent: boolean
  acknowledgmentSent: boolean
  internalError?: string
  acknowledgmentError?: string
}

/**
 * Enterprise email dispatch service for Wolvexis Technologies.
 * Sends an internal notification to the engineering team and
 * an auto-acknowledgment email to the prospective client.
 */
export async function sendContactInquiry(
  payload: ContactEmailPayload
): Promise<SendInquiryResult> {
  const result: SendInquiryResult = {
    internalSent: false,
    acknowledgmentSent: false,
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn(
      "[Resend Email Service] RESEND_API_KEY is not configured in environment variables. Skipping email dispatch."
    )
    return result
  }

  // 1. Dispatch Internal RFQ Notification to the team
  try {
    const internal = renderInternalInquiryEmail(payload)
    const { data: internalData, error: internalErr } = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: [EMAIL_CONFIG.internalRecipient],
      replyTo: payload.email,
      subject: internal.subject,
      html: internal.html,
    })

    if (internalErr) {
      console.error("[Resend] Internal notification failed:", internalErr)
      result.internalError = internalErr.message
    } else {
      console.info("[Resend] Internal notification sent successfully:", internalData?.id)
      result.internalSent = true
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    console.error("[Resend] Exception sending internal email:", err)
    result.internalError = message
  }

  // 2. Dispatch Client Confirmation / Auto-acknowledgment
  try {
    const clientEmail = renderClientAcknowledgmentEmail(payload)
    const { data: ackData, error: ackErr } = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: [payload.email],
      subject: clientEmail.subject,
      html: clientEmail.html,
    })

    if (ackErr) {
      // In sandbox mode with onboarding@resend.dev, Resend only allows sending to the verified account email.
      console.warn("[Resend] Client acknowledgment could not be sent (note: sandbox mode restrictions may apply):", ackErr)
      result.acknowledgmentError = ackErr.message
    } else {
      console.info("[Resend] Client acknowledgment sent successfully:", ackData?.id)
      result.acknowledgmentSent = true
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    console.warn("[Resend] Exception sending client acknowledgment:", err)
    result.acknowledgmentError = message
  }

  return result
}

/**
 * Diagnostic test utility to verify Resend setup
 */
export async function sendTestEmail(recipientEmail: string = "delivered@resend.dev") {
  const { data, error } = await resend.emails.send({
    from: EMAIL_CONFIG.from,
    to: [recipientEmail],
    subject: "Wolvexis Technologies — Resend Mailer Verification",
    html: `
      <div style="font-family: sans-serif; padding: 24px; background: #0B1F44; color: #ffffff; border-radius: 8px;">
        <h2 style="color: #D4AF6A; margin: 0 0 10px 0;">Resend Service Online</h2>
        <p style="color: #E2E6EB; line-height: 1.5;">This email confirms that the Wolvexis Technologies Resend email service is properly configured and operational.</p>
        <p style="font-family: monospace; font-size: 12px; color: rgba(255,255,255,0.7);">Timestamp: ${new Date().toISOString()}</p>
      </div>
    `,
  })

  if (error) {
    console.error("[Resend Test Error]", error)
    return { success: false, error }
  }

  console.info("[Resend Test Success]", data)
  return { success: true, data }
}

/**
 * Dispatches candidate application confirmation (No-Reply) to the applicant
 * and internal notification alert to the recruitment team.
 */
export async function sendCandidateApplicationEmails(
  payload: CandidateApplicationEmailPayload
) {
  const result = {
    internalAlertSent: false,
    confirmationSent: false,
    internalError: "",
    confirmationError: "",
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn("[Resend] RESEND_API_KEY not configured. Skipping application email dispatch.")
    return result
  }

  // 1. Dispatch Internal Recruiter Alert to the team
  try {
    const internal = renderInternalApplicationAlertEmail(payload)
    const { data, error } = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: [EMAIL_CONFIG.internalRecipient],
      replyTo: payload.email,
      subject: internal.subject,
      html: internal.html,
    })

    if (error) {
      console.error("[Resend] Internal application alert failed:", error)
      result.internalError = error.message
    } else {
      console.info("[Resend] Internal application alert sent:", data?.id)
      result.internalAlertSent = true
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    console.error("[Resend] Error sending internal application alert:", err)
    result.internalError = message
  }

  // 2. Dispatch Confirmation to applicant
  try {
    const isIntern = payload.type === "internship"
    const senderEmail = isIntern ? EMAIL_CONFIG.internships : EMAIL_CONFIG.careers
    const replyToAddress = isIntern ? "internships@wolvexistechnologies.cloud" : "careers@wolvexistechnologies.cloud"

    const confirmation = renderApplicationReceivedEmail(payload)
    const { data, error } = await resend.emails.send({
      from: senderEmail,
      to: [payload.email],
      replyTo: replyToAddress,
      subject: confirmation.subject,
      html: confirmation.html,
    })

    if (error) {
      console.warn("[Resend] Candidate confirmation could not be sent (sandbox restriction may apply):", error)
      result.confirmationError = error.message
    } else {
      console.info("[Resend] Candidate confirmation sent:", data?.id)
      result.confirmationSent = true
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    console.warn("[Resend] Error sending candidate confirmation:", err)
    result.confirmationError = message
  }

  return result
}

/**
 * Dispatches formal Onboarding Welcome email to an accepted intern or engineer.
 */
export async function sendCandidateOnboardingEmail(payload: OnboardingEmailPayload) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn("[Resend] RESEND_API_KEY not set. Skipping onboarding email.")
    return { success: false, error: "API key not configured" }
  }

  try {
    const isIntern = payload.type === "internship"
    const senderEmail = isIntern ? EMAIL_CONFIG.internships : EMAIL_CONFIG.careers
    const replyToAddress =
      payload.mentorEmail ||
      (isIntern ? "internships@wolvexistechnologies.cloud" : "careers@wolvexistechnologies.cloud")

    const onboarding = renderOnboardingEmail(payload)
    const emailParams: any = {
      from: senderEmail,
      to: [payload.candidateEmail],
      replyTo: replyToAddress,
      subject: onboarding.subject,
      html: onboarding.html,
    }

    // Attach Joining Letter document: use custom URL if provided (and auto-generate isn't forced), otherwise dynamically generate 2-page PDF
    if (payload.joiningLetterUrl && !payload.attachAutoOfferLetter) {
      emailParams.attachments = [
        {
          filename: `Wolvexis_Internship_Joining_Letter_${(payload.internshipId || "2026").replace(/[^a-zA-Z0-9]/g, "_")}.pdf`,
          path: payload.joiningLetterUrl,
        },
      ]
    } else {
      try {
        const pdfBytes = await generateOfferLetterPdf({
          referenceId: payload.internshipId || "WOL-INT-2026-001",
          issueDate: payload.issueDate,
          candidateName: payload.candidateName,
          candidateEmail: payload.candidateEmail,
          candidatePhone: payload.candidatePhone,
          candidateAddress: payload.candidateAddress,
          roleTitle: payload.roleTitle,
          startDate: payload.startDate,
          endDate: payload.endDate,
          duration: payload.duration,
          workMode: payload.workMode,
          workLocation: payload.workLocation,
          compensation: payload.compensation,
          submissionDeadline: payload.submissionDeadline,
        })
        const sanitizedCandidate = payload.candidateName.replace(/[^a-zA-Z0-9]/g, "_")
        emailParams.attachments = [
          {
            filename: `Wolvexis_Offer_Letter_${sanitizedCandidate}.pdf`,
            content: Buffer.from(pdfBytes),
          },
        ]
      } catch (pdfErr) {
        console.warn("[PDF] Could not attach dynamically generated offer letter:", pdfErr)
      }
    }

    const { data, error } = await resend.emails.send(emailParams)

    if (error) {
      console.error("[Resend] Onboarding email dispatch failed:", error)
      return { success: false, error: error.message }
    }

    console.info("[Resend] Onboarding email sent successfully:", data?.id)
    return { success: true, data }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    console.error("[Resend] Exception sending onboarding email:", err)
    return { success: false, error: message }
  }
}

/**
 * Dispatches formal Certificate of Completion email with official verification link
 */
export async function sendCertificateEmail(payload: CertificateEmailPayload) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn("[Resend] RESEND_API_KEY not set. Skipping certificate email.")
    return { success: false, error: "API key not configured" }
  }

  try {
    const certificateEmail = renderCertificateCompletionEmail(payload)
    const emailParams: any = {
      from: EMAIL_CONFIG.internships,
      to: [payload.candidateEmail],
      replyTo: "internships@wolvexistechnologies.cloud",
      subject: certificateEmail.subject,
      html: certificateEmail.html,
    }

    if (payload.attachCertificatePdf !== false) {
      try {
        const pdfBytes = await generateInternshipCertificatePdf({
          certificateId: payload.certificateId,
          candidateName: payload.candidateName,
          trackTitle: payload.trackTitle,
          internshipPeriod: payload.internshipPeriod,
          issueDate: payload.issueDate,
        })
        const sanitizedCandidate = payload.candidateName.replace(/[^a-zA-Z0-9]/g, "_")
        emailParams.attachments = [
          {
            filename: `Wolvexis_Internship_Certificate_${sanitizedCandidate}.pdf`,
            content: Buffer.from(pdfBytes),
          },
        ]
      } catch (pdfErr) {
        console.warn("[PDF] Could not attach dynamically generated internship certificate:", pdfErr)
      }
    }

    const { data, error } = await resend.emails.send(emailParams)

    if (error) {
      console.error("[Resend] Certificate email dispatch failed:", error)
      return { success: false, error: error.message }
    }

    console.info("[Resend] Certificate email sent successfully:", data?.id)
    return { success: true, data }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    console.error("[Resend] Exception sending certificate email:", err)
    return { success: false, error: message }
  }
}

export interface AdminComposeAttachment {
  filename: string
  content: Buffer
  contentType?: string
}

export interface AdminComposePayload {
  from?: string
  to: string[]
  cc?: string[]
  bcc?: string[]
  replyTo?: string
  subject: string
  message: string
  attachments?: AdminComposeAttachment[]
}

export async function sendAdminComposedEmail(payload: AdminComposePayload) {
  const apiKey = process.env.RESEND_API_KEY
  const fromAddress = payload.from || EMAIL_CONFIG.from

  if (!apiKey) {
    console.warn("[Resend] RESEND_API_KEY not set. Cannot send admin composed email.")
    return {
      success: false,
      from: fromAddress,
      error: "RESEND_API_KEY is not configured in environment variables",
    }
  }

  try {
    const senderLabel = fromAddress.split("<")[0]?.trim() || "Wolvexis Technologies"
    const rendered = renderAdminCustomEmail({
      subject: payload.subject,
      message: payload.message,
      senderLabel,
    })

    const emailParams: Parameters<typeof resend.emails.send>[0] = {
      from: fromAddress,
      to: payload.to,
      subject: rendered.subject,
      html: rendered.html,
      text: rendered.text,
    }

    if (payload.cc && payload.cc.length > 0) emailParams.cc = payload.cc
    if (payload.bcc && payload.bcc.length > 0) emailParams.bcc = payload.bcc
    if (payload.replyTo) emailParams.replyTo = payload.replyTo

    if (payload.attachments && payload.attachments.length > 0) {
      emailParams.attachments = payload.attachments.map((att) => ({
        filename: att.filename,
        content: att.content,
        ...(att.contentType ? { contentType: att.contentType } : {}),
      }))
    }

    const { data, error } = await resend.emails.send(emailParams)

    if (error) {
      console.error("[Resend] Admin composed email failed:", error)
      return { success: false, from: fromAddress, error: error.message }
    }

    console.info("[Resend] Admin composed email sent:", data?.id)
    return { success: true, from: fromAddress, id: data?.id }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    console.error("[Resend] Exception sending admin composed email:", err)
    return { success: false, from: fromAddress, error: message }
  }
}

export async function getResendMailInfo(resendId: string) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey || !resendId) {
    return { success: false, error: "RESEND_API_KEY or email ID unavailable" }
  }

  try {
    const { data, error } = await resend.emails.get(resendId)
    if (error) {
      return { success: false, error: error.message }
    }
    return { success: true, data }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    return { success: false, error: message }
  }
}

export async function listResendSentEmails(limit = 30) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return { success: false, data: [] as any[], error: "RESEND_API_KEY not configured" }
  }

  try {
    const { data, error } = await resend.emails.list({ limit })
    if (error) {
      return { success: false, data: [] as any[], error: error.message }
    }
    return { success: true, data: data?.data || [] }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error"
    return { success: false, data: [] as any[], error: message }
  }
}
