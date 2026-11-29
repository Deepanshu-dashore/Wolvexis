export interface ContactEmailPayload {
  name: string
  email: string
  company?: string
  service?: string
  budget?: string
  message: string
  referenceId: string
  submittedAt?: string
}

/**
 * Professional internal notification email template sent to the Wolvexis team
 */
export function renderInternalInquiryEmail(data: ContactEmailPayload): {
  subject: string
  html: string
} {
  const dateFormatted = data.submittedAt || new Date().toUTCString()
  const subject = `[RFQ Inflow] ${data.referenceId} — ${data.company || data.name} (${data.service || "Enterprise Inquiry"})`

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F6F8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #17191B;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #F4F6F8; padding: 36px 12px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 14px rgba(11, 31, 68, 0.04);">
          
          <!-- Brand Header -->
          <tr>
            <td style="background-color: #0B1F44; padding: 28px 32px; border-bottom: 3px solid #D4AF6A;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <div style="font-size: 20px; font-weight: 700; color: #FFFFFF; letter-spacing: 0.5px; text-transform: uppercase;">
                      Wolvexis<span style="color: #D4AF6A;"> Technologies</span>
                    </div>
                    <div style="font-size: 11px; color: rgba(255, 255, 255, 0.7); letter-spacing: 1.5px; text-transform: uppercase; margin-top: 4px; font-family: monospace;">
                      Engineering Tomorrow. Together.
                    </div>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 4px 10px; background-color: rgba(212, 175, 106, 0.15); border: 1px solid rgba(212, 175, 106, 0.4); border-radius: 4px; color: #D4AF6A; font-size: 11px; font-family: monospace; font-weight: 600;">
                      ${data.referenceId}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td style="padding: 32px;">
              <h1 style="font-size: 18px; font-weight: 700; color: #0B1F44; margin: 0 0 8px 0; letter-spacing: -0.2px;">
                New Inbound Project RFQ
              </h1>
              <p style="font-size: 13px; color: #5A626A; margin: 0 0 24px 0; line-height: 1.5;">
                A new project inquiry has been logged via the Wolvexis Technologies commercial portal.
              </p>

              <!-- Client Parameters Table -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="border: 1px solid #E2E6EB; border-radius: 6px; margin-bottom: 24px; background-color: #FAFAFC;">
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #E2E6EB; width: 35%; font-size: 12px; font-weight: 600; color: #5A626A; text-transform: uppercase; letter-spacing: 0.5px;">
                    Full Name
                  </td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #E2E6EB; font-size: 14px; font-weight: 600; color: #17191B;">
                    ${data.name}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #E2E6EB; font-size: 12px; font-weight: 600; color: #5A626A; text-transform: uppercase; letter-spacing: 0.5px;">
                    Work Email
                  </td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #E2E6EB; font-size: 14px; color: #2563EB;">
                    <a href="mailto:${data.email}" style="color: #2563EB; text-decoration: none; font-weight: 500;">${data.email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #E2E6EB; font-size: 12px; font-weight: 600; color: #5A626A; text-transform: uppercase; letter-spacing: 0.5px;">
                    Company / Org
                  </td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #E2E6EB; font-size: 14px; color: #17191B;">
                    ${data.company || "Not provided"}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #E2E6EB; font-size: 12px; font-weight: 600; color: #5A626A; text-transform: uppercase; letter-spacing: 0.5px;">
                    Discipline
                  </td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #E2E6EB; font-size: 14px; color: #0B1F44; font-weight: 600;">
                    ${data.service || "General Enterprise Inquiry"}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #E2E6EB; font-size: 12px; font-weight: 600; color: #5A626A; text-transform: uppercase; letter-spacing: 0.5px;">
                    Indicative Budget
                  </td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #E2E6EB; font-size: 14px; color: #17191B;">
                    ${data.budget || "Not specified"}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; font-size: 12px; font-weight: 600; color: #5A626A; text-transform: uppercase; letter-spacing: 0.5px;">
                    Timestamp
                  </td>
                  <td style="padding: 12px 16px; font-size: 13px; color: #5A626A; font-family: monospace;">
                    ${dateFormatted}
                  </td>
                </tr>
              </table>

              <!-- Project Description / Scope -->
              <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #0B1F44; margin-bottom: 8px;">
                Operational &amp; Technical Requirements:
              </div>
              <div style="padding: 16px; background-color: #F8FAFC; border-left: 3px solid #0B1F44; border-radius: 0 4px 4px 0; font-size: 14px; line-height: 1.6; color: #1E293B; white-space: pre-wrap; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
${data.message}
              </div>

              <!-- Quick Reply Action -->
              <div style="margin-top: 28px; text-align: left;">
                <a href="mailto:${data.email}?subject=Re:%20Wolvexis%20Inquiry%20[${data.referenceId}]" style="display: inline-block; padding: 12px 24px; background-color: #0B1F44; color: #FFFFFF; font-size: 13px; font-weight: 600; text-decoration: none; border-radius: 6px; letter-spacing: 0.5px;">
                  Reply Directly to Inquirer &rarr;
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #F5F7FA; padding: 20px 32px; border-top: 1px solid #E2E6EB; font-size: 11px; color: #8A929A; line-height: 1.5;">
              This notification was generated automatically by the Wolvexis Technologies Inbound Router.
              Confidential and privileged communication for internal engineering review only.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`
  return { subject, html }
}

/**
 * Professional client confirmation & auto-acknowledgment email template
 */
export function renderClientAcknowledgmentEmail(data: ContactEmailPayload): {
  subject: string
  html: string
} {
  const subject = `Inquiry Acknowledgment: Wolvexis Technologies [${data.referenceId}]`

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F6F8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #17191B;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #F4F6F8; padding: 40px 12px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 14px rgba(11, 31, 68, 0.04);">
          
          <!-- Header -->
          <tr>
            <td style="background-color: #0B1F44; padding: 32px 36px; border-bottom: 3px solid #D4AF6A;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <div style="font-size: 20px; font-weight: 700; color: #FFFFFF; letter-spacing: 0.5px; text-transform: uppercase;">
                      Wolvexis<span style="color: #D4AF6A;"> Technologies</span>
                    </div>
                    <div style="font-size: 11px; color: rgba(255, 255, 255, 0.7); letter-spacing: 1.5px; text-transform: uppercase; margin-top: 4px; font-family: monospace;">
                      Engineering Tomorrow. Together.
                    </div>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 4px 10px; background-color: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 4px; color: #FFFFFF; font-size: 11px; font-family: monospace; font-weight: 500;">
                      Ref: ${data.referenceId}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td style="padding: 36px;">
              <h1 style="font-size: 19px; font-weight: 700; color: #0B1F44; margin: 0 0 14px 0; letter-spacing: -0.2px;">
                Thank you for contacting Wolvexis Technologies.
              </h1>
              
              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 16px 0;">
                Dear ${data.name},
              </p>

              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 24px 0;">
                We have received your technical inquiry regarding <strong>${data.service || "Enterprise Engineering Services"}</strong>. Our engineering leads and solution architects are reviewing your specifications.
              </p>

              <!-- Next Steps Roadmap Box -->
              <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 20px; margin-bottom: 24px;">
                <div style="font-size: 12px; font-weight: 700; color: #0B1F44; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;">
                  Engagement Process
                </div>
                <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="padding: 6px 0; font-size: 13px; color: #475569; vertical-align: top;">
                      <span style="font-weight: 700; color: #0B1F44;">1. Architecture Review:</span> Initial evaluation of technical scope, stack alignment, and compliance constraints.
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; font-size: 13px; color: #475569; vertical-align: top;">
                      <span style="font-weight: 700; color: #0B1F44;">2. Technical Consultation:</span> Direct 30-minute discovery session with our engineering lead.
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; font-size: 13px; color: #475569; vertical-align: top;">
                      <span style="font-weight: 700; color: #0B1F44;">3. Statement of Work (SOW):</span> Transparent milestone breakdown, architecture roadmap, and deliverable SLAs.
                    </td>
                  </tr>
                </table>
              </div>

              <!-- Summary Table -->
              <div style="font-size: 12px; font-weight: 700; color: #0B1F44; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">
                Record of Your Submission
              </div>
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="border: 1px solid #E2E6EB; border-radius: 6px; margin-bottom: 24px; font-size: 13px;">
                <tr>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E6EB; color: #64748B; width: 40%; font-weight: 500;">Reference Number</td>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E6EB; color: #0B1F44; font-family: monospace; font-weight: 600;">${data.referenceId}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E6EB; color: #64748B; font-weight: 500;">Selected Discipline</td>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E6EB; color: #0B1F44; font-weight: 600;">${data.service || "General Enterprise Inquiry"}</td>
                </tr>
                ${data.company ? `
                <tr>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E6EB; color: #64748B; font-weight: 500;">Organization</td>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E6EB; color: #1E293B;">${data.company}</td>
                </tr>
                ` : ""}
                <tr>
                  <td style="padding: 10px 14px; color: #64748B; font-weight: 500;">Response SLA</td>
                  <td style="padding: 10px 14px; color: #059669; font-weight: 600;">Within 1 Business Day</td>
                </tr>
              </table>

              <p style="font-size: 13px; line-height: 1.6; color: #64748B; margin: 0;">
                If your project requires an urgent Non-Disclosure Agreement (NDA) prior to technical review, please reply directly to this email with your preferred bilateral agreement.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #0B1F44; padding: 24px 36px; border-top: 1px solid rgba(255, 255, 255, 0.1); color: #FFFFFF;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <div style="font-size: 12px; font-weight: 700; color: #FFFFFF; text-transform: uppercase; letter-spacing: 0.5px;">
                      Wolvexis Technologies
                    </div>
                    <div style="font-size: 11px; color: rgba(255, 255, 255, 0.65); line-height: 1.5; margin-top: 4px;">
                      Independent Software &amp; Digital Engineering Company<br>
                      Indore, Madhya Pradesh, India &bull; contact@wolvexis.com
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`
  return { subject, html }
}
