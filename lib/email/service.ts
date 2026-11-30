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
} from "@/lib/email/templates"
import { generateOfferLetterPdf } from "@/lib/pdf/offer-letter"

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

    // Attach Joining Letter document: either admin-provided URL or dynamically generated PDF
    if (payload.joiningLetterUrl) {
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
          candidateName: payload.candidateName,
          candidateEmail: payload.candidateEmail,
          roleTitle: payload.roleTitle,
          startDate: payload.startDate,
          endDate: payload.endDate,
          duration: payload.duration,
          workMode: payload.workMode,
          submissionDeadline: payload.submissionDeadline,
        })
        emailParams.attachments = [
          {
            filename: `Wolvexis_Internship_Joining_Letter_${(payload.internshipId || "2026").replace(/[^a-zA-Z0-9]/g, "_")}.pdf`,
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
    const { data, error } = await resend.emails.send({
      from: EMAIL_CONFIG.internships,
      to: [payload.candidateEmail],
      replyTo: "internships@wolvexistechnologies.cloud",
      subject: certificateEmail.subject,
      html: certificateEmail.html,
    })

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
