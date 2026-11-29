import { Resend } from "resend"

const apiKey = process.env.RESEND_API_KEY || ""

export const resend = new Resend(apiKey)

export const EMAIL_CONFIG = {
  from: process.env.RESEND_FROM_EMAIL || "Wolvexis Technologies <onboarding@resend.dev>",
  noReply: process.env.RESEND_NOREPLY_EMAIL || "Wolvexis No-Reply <onboarding@resend.dev>",
  internalRecipient: process.env.RESEND_NOTIFICATION_EMAIL || "delivered@resend.dev",
}
