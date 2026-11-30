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
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 14px rgba(11, 31, 68, 0.04);">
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
          <tr>
            <td style="padding: 32px;">
              <h1 style="font-size: 18px; font-weight: 700; color: #0B1F44; margin: 0 0 16px 0;">New Project Inquiry / RFQ Received</h1>
              <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border: 1px solid #E2E8F0; border-radius: 6px; font-size: 13px; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 8px 12px; background-color: #F8FAFC; width: 35%; font-weight: 600;">Client Name</td>
                  <td style="padding: 8px 12px; font-weight: 700;">${data.name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 12px; background-color: #F8FAFC; font-weight: 600;">Email</td>
                  <td style="padding: 8px 12px;"><a href="mailto:${data.email}" style="color: #2563EB;">${data.email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 12px; background-color: #F8FAFC; font-weight: 600;">Organization</td>
                  <td style="padding: 8px 12px;">${data.company || "Not provided"}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 12px; background-color: #F8FAFC; font-weight: 600;">Service / Track</td>
                  <td style="padding: 8px 12px; color: #2563EB; font-weight: 600;">${data.service || "General Enterprise Inquiry"}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 12px; background-color: #F8FAFC; font-weight: 600;">Target Budget</td>
                  <td style="padding: 8px 12px;">${data.budget || "Not specified"}</td>
                </tr>
              </table>
              <div style="font-size: 12px; font-weight: 700; color: #0B1F44; text-transform: uppercase; margin-bottom: 8px;">Technical Scope &amp; Message:</div>
              <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 14px; font-size: 13px; color: #334155; line-height: 1.6; white-space: pre-wrap;">${data.message}</div>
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
 * Confirmation sent to clients upon RFQ inquiry submission
 */
export function renderClientAcknowledgmentEmail(data: ContactEmailPayload): {
  subject: string
  html: string
} {
  const subject = `Inquiry Acknowledgment [Ref: ${data.referenceId}] — Wolvexis Technologies`

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F6F8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #17191B;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="padding: 36px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="background-color: #0B1F44; padding: 28px 32px; border-bottom: 3px solid #D4AF6A;">
              <div style="font-size: 20px; font-weight: 700; color: #FFFFFF; text-transform: uppercase;">
                Wolvexis<span style="color: #D4AF6A;"> Technologies</span>
              </div>
              <div style="font-size: 11px; color: rgba(255, 255, 255, 0.7); letter-spacing: 1.5px; text-transform: uppercase; margin-top: 4px; font-family: monospace;">
                Engineering Tomorrow. Together.
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="font-size: 19px; font-weight: 700; color: #0B1F44; margin: 0 0 14px 0;">
                Thank you for contacting Wolvexis Technologies.
              </h1>
              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 16px 0;">
                Dear ${data.name},
              </p>
              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 24px 0;">
                We have received your technical inquiry regarding <strong>${data.service || "Enterprise Engineering Services"}</strong>. Our solution architects are reviewing your specifications.
              </p>
              <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; margin-bottom: 24px; font-size: 13px;">
                <tr>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #64748B; width: 40%;">Reference Number</td>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #0B1F44; font-family: monospace; font-weight: 600;">${data.referenceId}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 14px; color: #64748B;">Response SLA</td>
                  <td style="padding: 10px 14px; color: #059669; font-weight: 600;">Within 1 Business Day</td>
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

export interface CandidateApplicationEmailPayload {
  name: string
  email: string
  phone?: string
  roleTitle: string
  type: "job" | "internship"
  referenceId: string
  portfolioUrl?: string
  githubUrl?: string
  linkedinUrl?: string
  resumeUrl: string
  coverLetter?: string
  appliedAt?: string
}

/**
 * Automated No-Reply confirmation email dispatched to candidates upon applying
 */
export function renderApplicationReceivedEmail(data: CandidateApplicationEmailPayload): {
  subject: string
  html: string
} {
  const isInternship = data.type === "internship"
  const programType = isInternship ? "Internship Application" : "Engineering Role Application"
  const subject = `Application Received: ${data.roleTitle} [Ref: ${data.referenceId}] — Wolvexis Technologies`

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F6F8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #17191B;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="padding: 36px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="background-color: #0B1F44; padding: 28px 32px; border-bottom: 3px solid #2563EB;">
              <div style="font-size: 20px; font-weight: 700; color: #FFFFFF; text-transform: uppercase;">
                Wolvexis<span style="color: #60A5FA;"> Technologies</span>
              </div>
              <div style="font-size: 11px; color: rgba(255, 255, 255, 0.7); letter-spacing: 1.5px; text-transform: uppercase; margin-top: 4px; font-family: monospace;">
                Engineering Candidate Desk
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="font-size: 19px; font-weight: 700; color: #0B1F44; margin: 0 0 14px 0;">
                Application Received Successfully
              </h1>
              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 16px 0;">
                Dear ${data.name},
              </p>
              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 24px 0;">
                Thank you for applying for <strong>${data.roleTitle}</strong> at Wolvexis Technologies. Your application has been logged under reference ID <strong>${data.referenceId}</strong>.
              </p>
              <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; margin-bottom: 24px; font-size: 13px;">
                <tr>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #64748B; width: 40%;">Role Applied</td>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #0B1F44; font-weight: 600;">${data.roleTitle}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #64748B;">Category</td>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #2563EB; font-weight: 600;">${programType}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 14px; color: #64748B;">Evaluation SLA</td>
                  <td style="padding: 10px 14px; color: #059669; font-weight: 600;">3 to 5 Business Days</td>
                </tr>
              </table>
              <div style="background-color: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 6px; padding: 16px; margin-bottom: 24px;">
                <p style="font-size: 13px; line-height: 1.6; color: #1E3A8A; margin: 0;">
                  You can track your application status live anytime at:<br>
                  <a href="https://wolvexistechnologies.cloud/careers/status?id=${data.referenceId}" style="color: #2563EB; font-weight: 700; word-break: break-all;">Check Live Application Status &rarr;</a>
                </p>
              </div>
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
 * Internal notification dispatched to the recruitment team when an application arrives
 */
export function renderInternalApplicationAlertEmail(data: CandidateApplicationEmailPayload): {
  subject: string
  html: string
} {
  const subject = `[New Application] ${data.type.toUpperCase()}: ${data.name} — ${data.roleTitle} (${data.referenceId})`

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F6F8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="padding: 32px 12px;">
    <tr>
      <td align="center">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 8px;">
          <tr>
            <td style="background-color: #0F172A; padding: 24px; border-bottom: 3px solid #3B82F6; color: #FFFFFF;">
              <div style="font-size: 18px; font-weight: 700;">New Candidate Submission</div>
              <div style="font-size: 11px; color: #94A3B8; font-family: monospace; margin-top: 4px;">Ref: ${data.referenceId}</div>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border: 1px solid #E2E8F0; border-radius: 6px; font-size: 13px; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 8px 12px; background-color: #F8FAFC; width: 35%; font-weight: 600;">Candidate Name</td>
                  <td style="padding: 8px 12px; font-weight: 700;">${data.name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 12px; background-color: #F8FAFC; font-weight: 600;">Email</td>
                  <td style="padding: 8px 12px;"><a href="mailto:${data.email}">${data.email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 12px; background-color: #F8FAFC; font-weight: 600;">Role</td>
                  <td style="padding: 8px 12px; font-weight: 600; color: #2563EB;">${data.roleTitle} (${data.type})</td>
                </tr>
                <tr>
                  <td style="padding: 8px 12px; background-color: #F8FAFC; font-weight: 600;">Resume</td>
                  <td style="padding: 8px 12px;"><a href="${data.resumeUrl}" target="_blank" style="color: #2563EB; font-weight: 700;">View Resume &rarr;</a></td>
                </tr>
              </table>
              ${data.coverLetter ? `<div style="background-color: #F8FAFC; padding: 12px; border-radius: 6px; font-size: 13px; color: #334155;"><strong>Applicant Note:</strong> ${data.coverLetter}</div>` : ""}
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

export interface OnboardingEmailPayload {
  candidateName: string
  candidateEmail: string
  roleTitle: string
  type: "internship" | "full-time"
  mentorName?: string
  mentorEmail?: string
  startDate?: string
}

/**
 * Onboarding Welcome Email sent to accepted interns or engineers
 */
export function renderOnboardingEmail(data: OnboardingEmailPayload): {
  subject: string
  html: string
} {
  const isInternship = data.type === "internship"
  const programLabel = isInternship ? "Engineering Internship Program" : "Engineering Team"
  const subject = `Welcome to Wolvexis Technologies — Onboarding & First Steps (${data.roleTitle})`

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F6F8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #17191B;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="padding: 36px 12px;">
    <tr>
      <td align="center">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="background-color: #0B1F44; padding: 28px 32px; border-bottom: 3px solid #10B981;">
              <div style="font-size: 20px; font-weight: 700; color: #FFFFFF; text-transform: uppercase;">
                Wolvexis<span style="color: #34D399;"> Technologies</span>
              </div>
              <div style="font-size: 11px; color: rgba(255, 255, 255, 0.7); letter-spacing: 1.5px; text-transform: uppercase; margin-top: 4px; font-family: monospace;">
                ${programLabel} &bull; Welcome Aboard
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding: 36px;">
              <h1 style="font-size: 20px; font-weight: 700; color: #0B1F44; margin: 0 0 16px 0;">
                Welcome to the Wolvexis Engineering Family!
              </h1>
              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 16px 0;">
                Dear ${data.candidateName},
              </p>
              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 24px 0;">
                Congratulations! We are thrilled to welcome you as a <strong>${data.roleTitle}</strong> at Wolvexis Technologies. We were impressed by your technical clarity, curiosity, and alignment with our engineering ethos.
              </p>
              <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; margin-bottom: 24px; font-size: 13px;">
                <tr>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #64748B; width: 40%;">Role Designation</td>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #0B1F44; font-weight: 700;">${data.roleTitle}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #64748B;">Track Category</td>
                  <td style="padding: 10px 14px; border-bottom: 1px solid #E2E8F0; color: #10B981; font-weight: 600;">${data.type.toUpperCase()}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 14px; color: #64748B;">Designated Mentor</td>
                  <td style="padding: 10px 14px; color: #0B1F44; font-weight: 600;">${data.mentorName || "Engineering Lead"} (${data.mentorEmail || "internships@wolvexistechnologies.cloud"})</td>
                </tr>
              </table>
              <div style="font-size: 12px; font-weight: 700; color: #0B1F44; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;">
                Your Immediate Onboarding Steps
              </div>
              <div style="background-color: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 6px; padding: 18px; margin-bottom: 24px;">
                <ol style="margin: 0; padding-left: 20px; font-size: 13px; line-height: 1.8; color: #065F46;">
                  <li><strong>Repository Access:</strong> Check your GitHub notification to accept repository read/write access.</li>
                  <li><strong>Local Environment Setup:</strong> Clone our starter modules and verify local Node.js / Docker setup.</li>
                  <li><strong>Introductory Standup:</strong> Meet your assigned mentor for technical sprint alignment.</li>
                </ol>
              </div>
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

export interface CertificateEmailPayload {
  candidateName: string
  candidateEmail: string
  certificateId: string
  trackTitle: string
  issueDate?: string
  mentorName?: string
  skillsVerified?: string
  certificateUrl?: string
}

/**
 * Official Certificate of Completion dispatch email sent to candidate upon successful graduation/track completion
 */
export function renderCertificateCompletionEmail(data: CertificateEmailPayload): {
  subject: string
  html: string
} {
  const dateStr = data.issueDate || new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
  const verificationLink = data.certificateUrl || `https://wolvexistechnologies.cloud/verify-certificate?id=${data.certificateId}`
  const subject = `Official Certificate of Completion: ${data.trackTitle} [ID: ${data.certificateId}] — Wolvexis Technologies`

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${subject}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F6F8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #17191B;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="padding: 36px 12px;">
    <tr>
      <td align="center">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 14px rgba(11, 31, 68, 0.05);">
          <!-- Header with Gold Accent -->
          <tr>
            <td style="background-color: #0B1F44; padding: 28px 32px; border-bottom: 3px solid #D4AF6A;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <div style="font-size: 20px; font-weight: 700; color: #FFFFFF; text-transform: uppercase;">
                      Wolvexis<span style="color: #D4AF6A;"> Technologies</span>
                    </div>
                    <div style="font-size: 11px; color: rgba(255, 255, 255, 0.7); letter-spacing: 1.5px; text-transform: uppercase; margin-top: 4px; font-family: monospace;">
                      Engineering Verification Authority
                    </div>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 4px 10px; background-color: rgba(212, 175, 106, 0.15); border: 1px solid rgba(212, 175, 106, 0.4); border-radius: 4px; color: #D4AF6A; font-size: 11px; font-family: monospace; font-weight: 700;">
                      ${data.certificateId}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 36px;">
              <h1 style="font-size: 21px; font-weight: 700; color: #0B1F44; margin: 0 0 16px 0;">
                Certificate of Completion Awarded
              </h1>

              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 16px 0;">
                Dear ${data.candidateName},
              </p>

              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 24px 0;">
                Congratulations on successfully completing your engineering internship track: <strong>${data.trackTitle}</strong> at Wolvexis Technologies. Your disciplined code contributions, architecture reviews, and team standup participation have met our engineering standards.
              </p>

              <!-- Certificate Verification Card -->
              <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 22px; margin-bottom: 24px;">
                <div style="font-size: 12px; font-weight: 700; color: #0B1F44; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 14px;">
                  Official Credential Verification Record
                </div>
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="font-size: 13px;">
                  <tr>
                    <td style="padding: 6px 0; color: #64748B; width: 40%;">Recipient Name:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-weight: 700;">${data.candidateName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Awarded Track:</td>
                    <td style="padding: 6px 0; color: #2563EB; font-weight: 600;">${data.trackTitle}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Verification ID:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-family: monospace; font-weight: 700;">${data.certificateId}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Date of Issuance:</td>
                    <td style="padding: 6px 0; color: #0F172A;">${dateStr}</td>
                  </tr>
                  ${data.mentorName ? `
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Supervising Mentor:</td>
                    <td style="padding: 6px 0; color: #0F172A;">${data.mentorName}</td>
                  </tr>
                  ` : ""}
                  ${data.skillsVerified ? `
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Skills Verified:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-weight: 500;">${data.skillsVerified}</td>
                  </tr>
                  ` : ""}
                </table>
              </div>

              <!-- Online Verification Link -->
              <div style="text-align: center; margin-bottom: 24px;">
                <a href="${verificationLink}" style="display: inline-block; padding: 12px 28px; background-color: #0B1F44; color: #FFFFFF; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; border-radius: 6px; text-decoration: none;">
                  Verify &amp; Download Certificate Online &rarr;
                </a>
              </div>

              <p style="font-size: 12px; line-height: 1.6; color: #64748B; margin: 0;">
                <strong>Authenticity Note:</strong> This certificate represents verified participation and code contributions on practical software engineering modules at Wolvexis Technologies. It can be verified globally anytime via our online portal using ID: <code style="font-family: monospace; color: #0B1F44;">${data.certificateId}</code>.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #0B1F44; padding: 20px 36px; border-top: 1px solid rgba(255, 255, 255, 0.1); color: #FFFFFF;">
              <div style="font-size: 11px; color: rgba(255, 255, 255, 0.65); line-height: 1.5;">
                Wolvexis Technologies &bull; Independent Software &amp; Digital Engineering Company<br>
                Verification Desk: internships@wolvexistechnologies.cloud &bull; Indore, India
              </div>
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
