import { Resend } from "resend"

const apiKey = process.env.RESEND_API_KEY || ""

export const resend = new Resend(apiKey)

export const EMAIL_CONFIG = {
  // General enquiries and business communication (central shared inbox)
  from: process.env.RESEND_FROM_EMAIL || "Wolvexis Technologies <hello@wolvexistechnologies.cloud>",
  // Automated emails; no replies expected (OTP, verification)
  noReply: process.env.RESEND_NOREPLY_EMAIL || "Wolvexis Technologies <noreply@wolvexistechnologies.cloud>",
  // Internship applications, candidate communication, offer letters, status updates
  internships: process.env.RESEND_INTERNSHIPS_EMAIL || "Wolvexis Internship Team <internships@wolvexistechnologies.cloud>",
  // Job applications and recruitment
  careers: process.env.RESEND_CAREERS_EMAIL || "Wolvexis Careers Team <careers@wolvexistechnologies.cloud>",
  // Technical and customer support
  support: process.env.RESEND_SUPPORT_EMAIL || "Wolvexis Support Team <support@wolvexistechnologies.cloud>",
  // Invoices and payment-related queries
  billing: process.env.RESEND_BILLING_EMAIL || "Wolvexis Billing Team <billing@wolvexistechnologies.cloud>",
  // Privacy and data-related requests
  privacy: process.env.RESEND_PRIVACY_EMAIL || "privacy@wolvexistechnologies.cloud",
  // Chief Financial Officer & executive finance correspondence
  cfo: process.env.RESEND_CFO_EMAIL || "Wolvexis CFO Office <cfo@wolvexistechnologies.cloud>",
  // Human Resources & talent operations
  hr: process.env.RESEND_HR_EMAIL || "Wolvexis HR Team <hr@wolvexistechnologies.cloud>",
  // Monitored incoming notifications / central inbox
  internalRecipient: process.env.RESEND_NOTIFICATION_EMAIL || "hello@wolvexistechnologies.cloud",
}
