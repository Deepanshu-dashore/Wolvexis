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
 * Automated acknowledgement email dispatched to candidates upon applying
 */
export function renderApplicationReceivedEmail(data: CandidateApplicationEmailPayload): {
  subject: string
  html: string
} {
  const appliedDate = data.appliedAt || new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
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
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 14px rgba(11, 31, 68, 0.05);">
          <!-- Header with White Background & Company Logo -->
          <tr>
            <td style="background-color: #FFFFFF; padding: 24px 32px; border-bottom: 2px solid #E2E8F0;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <img src="https://wolvexistechnologies.cloud/company-logo.png" alt="Wolvexis Technologies" width="220" style="display: block; max-width: 220px; height: auto;" />
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 4px 10px; background-color: #F1F5F9; border: 1px solid #CBD5E1; border-radius: 6px; color: #0F172A; font-size: 11px; font-family: monospace; font-weight: 700;">
                      ${data.referenceId}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 32px 36px;">
              <p style="font-size: 15px; line-height: 1.6; color: #0F172A; margin: 0 0 16px 0;">
                Dear <strong>${data.name}</strong>,
              </p>

              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 16px 0;">
                Thank you for your interest in <strong>Wolvexis Technologies</strong>.
              </p>

              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 24px 0;">
                We are pleased to inform you that your application for the <strong>${data.roleTitle}</strong> position has been successfully received.
              </p>

              <p style="font-size: 13px; line-height: 1.6; color: #334155; margin: 0 0 14px 0;">
                Your application has been registered in our system with the following details:
              </p>

              <!-- Application Details Card -->
              <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 18px 20px; margin-bottom: 24px;">
                <div style="font-size: 11px; font-family: monospace; font-weight: 700; color: #0B1F44; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;">
                  Application Details
                </div>
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="font-size: 13px;">
                  <tr>
                    <td style="padding: 6px 0; color: #64748B; width: 40%;">Application ID:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-family: monospace; font-weight: 700;">${data.referenceId}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Candidate Name:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-weight: 600;">${data.name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Applied Position:</td>
                    <td style="padding: 6px 0; color: #2563EB; font-weight: 600;">${data.roleTitle}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Application Date:</td>
                    <td style="padding: 6px 0; color: #0F172A;">${appliedDate}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Application Status:</td>
                    <td style="padding: 6px 0; color: #059669; font-weight: 700;">Received</td>
                  </tr>
                </table>
              </div>

              <!-- What Happens Next -->
              <div style="margin-bottom: 24px;">
                <h2 style="font-size: 14px; font-weight: 700; color: #0B1F44; margin: 0 0 10px 0;">
                  What Happens Next?
                </h2>
                <p style="font-size: 13px; line-height: 1.6; color: #334155; margin: 0 0 10px 0;">
                  Our recruitment team will review your application and evaluate your profile based on the requirements of the position.
                </p>
                <p style="font-size: 13px; line-height: 1.6; color: #334155; margin: 0 0 10px 0;">
                  If your profile is shortlisted, our team will contact you through your registered email address regarding the next stage of the selection process.
                </p>
                <p style="font-size: 13px; line-height: 1.6; color: #334155; margin: 0 0 16px 0;">
                  Please keep your email address active and check your inbox regularly for further updates.
                </p>
              </div>

              <!-- Live Status Link Button -->
              <div style="text-align: center; margin-bottom: 24px;">
                <a href="https://www.wolvexistechnologies.cloud/careers/status?id=${encodeURIComponent(data.referenceId)}" style="display: inline-block; padding: 11px 26px; background-color: #0B1F44; color: #FFFFFF; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; border-radius: 6px; text-decoration: none;">
                  Track Live Status Online &rarr;
                </a>
              </div>

              <p style="font-size: 13px; line-height: 1.6; color: #334155; margin: 0 0 20px 0;">
                Thank you for considering Wolvexis Technologies as part of your professional journey.
              </p>

              <!-- Sign-off -->
              <div style="border-top: 1px solid #E2E8F0; pt: 16px; font-size: 13px; line-height: 1.6; color: #334155;">
                <p style="margin: 16px 0 4px 0; font-weight: 600; color: #0F172A;">Best Regards,</p>
                <p style="margin: 0; font-weight: 700; color: #0B1F44;">Recruitment &amp; Internship Coordination Team</p>
                <p style="margin: 0; color: #475569;">Wolvexis Technologies</p>
                <p style="margin: 4px 0 0 0;">
                  <a href="mailto:hello@wolvexistechnologies.cloud" style="color: #2563EB;">hello@wolvexistechnologies.cloud</a> &bull; 
                  <a href="https://wolvexistechnologies.cloud" style="color: #2563EB;">https://wolvexistechnologies.cloud</a>
                </p>
              </div>
            </td>
          </tr>

          <!-- Footer Disclaimer -->
          <tr>
            <td style="background-color: #F8FAFC; padding: 16px 36px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="font-size: 11px; line-height: 1.5; color: #64748B; margin: 0;">
                This is an automated acknowledgement of your application submission. Please do not reply to this email. For queries, contact us at the email address above.
              </p>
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
  candidatePhone?: string
  candidateAddress?: string
  roleTitle: string
  type: "internship" | "full-time" | "job"
  internshipId?: string
  issueDate?: string
  department?: string
  startDate?: string
  endDate?: string
  duration?: string
  workMode?: string
  workLocation?: string
  workSchedule?: string
  compensation?: string
  reportingManager?: string
  mentorName?: string
  mentorEmail?: string
  submissionDeadline?: string
  joiningLetterUrl?: string
  attachAutoOfferLetter?: boolean
}

/**
 * Onboarding Welcome Email sent to accepted candidates and interns
 */
export function renderOnboardingEmail(data: OnboardingEmailPayload): {
  subject: string
  html: string
} {
  const isInternship = data.type === "internship"
  const internshipId = data.internshipId || `WOL-INT-2026-${Math.random().toString(36).substring(2, 6).toUpperCase()}`
  const department = data.department || (isInternship ? "Software Engineering & Product Development" : "Core Systems Engineering")
  const duration = data.duration || (data.startDate && data.endDate ? `${data.startDate} to ${data.endDate}` : "3 Months (Coordinated with Lead)")
  const workMode = data.workMode || "Remote [India]"
  const workSchedule = data.workSchedule || "Monday – Friday, 10:00 AM – 6:00 PM IST (Flexible)"
  const reportingManager = data.reportingManager || data.mentorName || "Siddharth Roy (Senior Engineering Lead)"
  const deadline = data.submissionDeadline || "within 3 business days of receiving this email"

  const subject = `Congratulations & Welcome to Wolvexis Technologies — ${data.roleTitle} [ID: ${internshipId}]`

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
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 620px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 14px rgba(11, 31, 68, 0.05);">
          <!-- Header with White Background & Company Logo -->
          <tr>
            <td style="background-color: #FFFFFF; padding: 24px 32px; border-bottom: 2px solid #E2E8F0;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <img src="https://wolvexistechnologies.cloud/company-logo.png" alt="Wolvexis Technologies" width="220" style="display: block; max-width: 220px; height: auto;" />
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 4px 10px; background-color: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 6px; color: #065F46; font-size: 11px; font-family: monospace; font-weight: 700;">
                      ${internshipId}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 32px 36px;">
              <p style="font-size: 15px; line-height: 1.6; color: #0F172A; margin: 0 0 16px 0;">
                Dear <strong>${data.candidateName}</strong>,
              </p>

              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 14px 0;">
                Greetings from <strong>Wolvexis Technologies</strong>!
              </p>

              <p style="font-size: 14px; line-height: 1.6; color: #059669; font-weight: 600; margin: 0 0 16px 0;">
                Congratulations on your selection for the ${data.roleTitle} position.
              </p>

              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 24px 0;">
                We are pleased to welcome you to Wolvexis Technologies. We look forward to having you join our team and hope this internship provides you with valuable practical experience, professional exposure, and opportunities to develop your skills.
              </p>

              <!-- Your Internship Details Card -->
              <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 20px 22px; margin-bottom: 24px;">
                <div style="font-size: 11px; font-family: monospace; font-weight: 700; color: #0B1F44; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px;">
                  Your Internship Details
                </div>
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="font-size: 13px;">
                  <tr>
                    <td style="padding: 6px 0; color: #64748B; width: 38%;">Internship ID:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-family: monospace; font-weight: 700;">${internshipId}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Position:</td>
                    <td style="padding: 6px 0; color: #2563EB; font-weight: 600;">${data.roleTitle}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Department:</td>
                    <td style="padding: 6px 0; color: #0F172A;">${department}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Internship Duration:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-weight: 500;">${duration}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Working Mode:</td>
                    <td style="padding: 6px 0; color: #0F172A;">${workMode}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Working Schedule:</td>
                    <td style="padding: 6px 0; color: #0F172A;">${workSchedule}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Reporting Manager:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-weight: 600;">${reportingManager}</td>
                  </tr>
                </table>
              </div>

              <!-- Important Onboarding Documents -->
              <div style="background-color: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 8px; padding: 20px 22px; margin-bottom: 24px;">
                <div style="font-size: 12px; font-weight: 700; color: #1E40AF; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px;">
                  Important Onboarding Documents
                </div>
                <p style="font-size: 13px; line-height: 1.6; color: #1E3A8A; margin: 0 0 10px 0;">
                  Please find the following documents attached to this email / linked for your review:
                </p>
                <ol style="margin: 0; padding-left: 20px; font-size: 13px; line-height: 1.8; color: #1E3A8A;">
                  <li><strong>Internship Joining Letter &amp; Agreement</strong></li>
                  <li><strong>Internship Terms and Conditions</strong></li>
                  <li><strong>Internship Guidelines</strong></li>
                </ol>

                ${data.joiningLetterUrl ? `
                <div style="margin-top: 16px; padding-top: 12px; border-top: 1px dashed #BFDBFE;">
                  <a href="${data.joiningLetterUrl}" target="_blank" style="display: inline-block; padding: 10px 20px; background-color: #2563EB; color: #FFFFFF; font-size: 12px; font-weight: 700; border-radius: 6px; text-decoration: none;">
                    Download Attached Joining Letter &amp; Agreement &rarr;
                  </a>
                </div>
                ` : ""}

                <p style="font-size: 12px; line-height: 1.6; color: #1E3A8A; margin: 12px 0 0 0;">
                  Please review the documents carefully, complete the required candidate details, sign the agreement, and return the signed copy by <strong>${deadline}</strong>.
                </p>
              </div>

              <!-- Before Your Joining Date Checklist -->
              <div style="margin-bottom: 24px;">
                <h2 style="font-size: 14px; font-weight: 700; color: #0B1F44; margin: 0 0 10px 0;">
                  Before Your Joining Date
                </h2>
                <p style="font-size: 13px; line-height: 1.6; color: #334155; margin: 0 0 8px 0;">
                  Please ensure that you:
                </p>
                <ul style="margin: 0; padding-left: 20px; font-size: 13px; line-height: 1.8; color: #334155;">
                  <li>Submit the signed internship agreement.</li>
                  <li>Confirm your acceptance by replying to this email.</li>
                  <li>Keep your registered email address active for official communication.</li>
                  <li>Review the internship guidelines and reporting instructions.</li>
                </ul>
              </div>

              <p style="font-size: 13px; line-height: 1.6; color: #334155; margin: 0 0 16px 0;">
                Further details regarding your assigned tasks, reporting process, communication channels, and initial orientation will be shared separately.
              </p>

              <p style="font-size: 13px; line-height: 1.6; color: #334155; margin: 0 0 24px 0;">
                Once again, congratulations on becoming part of Wolvexis Technologies. We wish you a productive and rewarding learning experience.
              </p>

              <!-- Sign-off matching requested format -->
              <div style="border-top: 1px solid #E2E8F0; padding-top: 18px; font-size: 13px; line-height: 1.6; color: #334155;">
                <p style="margin: 0 0 4px 0; font-weight: 600; color: #0F172A;">Best Regards,</p>
                <p style="margin: 0; font-weight: 700; color: #0B1F44;">Human Resources &amp; Internship Coordination Team</p>
                <p style="margin: 0; color: #475569;">Wolvexis Technologies</p>
                <p style="margin: 4px 0 0 0;">
                  <a href="mailto:hello@wolvexistechnologies.cloud" style="color: #2563EB;">hello@wolvexistechnologies.cloud</a> &bull; 
                  <a href="https://www.wolvexistechnologies.cloud" style="color: #2563EB;">www.wolvexistechnologies.cloud</a>
                </p>
              </div>
            </td>
          </tr>

          <!-- Footer Note -->
          <tr>
            <td style="background-color: #F8FAFC; padding: 16px 36px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="font-size: 11px; line-height: 1.5; color: #64748B; margin: 0;">
                Wolvexis Technologies &bull; Independent Software &amp; Digital Engineering Company &bull; Indore, India
              </p>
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
  internshipPeriod?: string
  issueDate?: string
  mentorName?: string
  skillsVerified?: string
  certificateUrl?: string
  attachCertificatePdf?: boolean
}

/**
 * Official Certificate of Completion dispatch email sent to candidate upon successful graduation/track completion
 */
export function renderCertificateCompletionEmail(data: CertificateEmailPayload): {
  subject: string
  html: string
} {
  const dateStr =
    data.issueDate ||
    new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  const verificationLink =
    data.certificateUrl ||
    `https://www.wolvexistechnologies.cloud/verify-certificate?id=${encodeURIComponent(
      data.certificateId
    )}`
  const subject = `Certificate of Completion Awarded: ${data.trackTitle} [ID: ${data.certificateId}] — Wolvexis Technologies`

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
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 620px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 14px rgba(11, 31, 68, 0.05);">
          <!-- Header with White Background & Company Logo -->
          <tr>
            <td style="background-color: #FFFFFF; padding: 24px 32px; border-bottom: 2px solid #E2E8F0;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <img src="https://wolvexistechnologies.cloud/company-logo.png" alt="Wolvexis Technologies" width="220" style="display: block; max-width: 220px; height: auto;" />
                  </td>
                  <td align="right">
                    <span style="display: inline-block; padding: 4px 10px; background-color: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 6px; color: #065F46; font-size: 11px; font-family: monospace; font-weight: 700;">
                      ${data.certificateId}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 32px 36px;">
              <div style="margin: 0 0 18px 0;">
                <span style="display: inline-block; font-size: 10.5px; font-family: monospace; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #B45309; background-color: #FFFBEB; border: 1px solid #FDE68A; padding: 4px 10px; border-radius: 999px; margin-bottom: 10px;">
                  Official Credential Issued
                </span>
                <h1 style="font-size: 21px; font-weight: 700; color: #0B1F44; margin: 0;">
                  Certificate of Completion Awarded
                </h1>
              </div>

              <p style="font-size: 15px; line-height: 1.6; color: #0F172A; margin: 0 0 14px 0;">
                Dear <strong>${data.candidateName}</strong>,
              </p>

              <p style="font-size: 14px; line-height: 1.6; color: #059669; font-weight: 600; margin: 0 0 14px 0;">
                Congratulations on successfully completing your ${data.trackTitle} at Wolvexis Technologies!
              </p>

              <p style="font-size: 14px; line-height: 1.6; color: #334155; margin: 0 0 24px 0;">
                We are pleased to recognize your practical engineering contributions, task execution, code reviews, and commitment to technical excellence throughout your engagement with our team.
              </p>

              <!-- Credential Verification Record Card -->
              <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 20px 22px; margin-bottom: 24px;">
                <div style="font-size: 11px; font-family: monospace; font-weight: 700; color: #0B1F44; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px;">
                  Official Credential Verification Record
                </div>
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="font-size: 13px;">
                  <tr>
                    <td style="padding: 6px 0; color: #64748B; width: 38%;">Recipient Name:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-weight: 700;">${data.candidateName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Awarded Track:</td>
                    <td style="padding: 6px 0; color: #2563EB; font-weight: 600;">${data.trackTitle}</td>
                  </tr>
                  ${data.internshipPeriod ? `
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Internship Period:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-weight: 500;">${data.internshipPeriod}</td>
                  </tr>
                  ` : ""}
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Credential ID:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-family: monospace; font-weight: 700;">${data.certificateId}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Date of Issue:</td>
                    <td style="padding: 6px 0; color: #0F172A;">${dateStr}</td>
                  </tr>
                  ${data.mentorName ? `
                  <tr>
                    <td style="padding: 6px 0; color: #64748B;">Supervising Mentor:</td>
                    <td style="padding: 6px 0; color: #0F172A; font-weight: 600;">${data.mentorName}</td>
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

              <!-- Attached Certificate & Online Verification Box -->
              <div style="background-color: #EFF6FF; border: 1px solid #BFDBFE; border-radius: 8px; padding: 20px 22px; margin-bottom: 24px;">
                <div style="font-size: 12px; font-weight: 700; color: #1E40AF; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px;">
                  Certificate Attachment &amp; Online Verification
                </div>
                <p style="font-size: 13px; line-height: 1.6; color: #1E3A8A; margin: 0 0 14px 0;">
                  Your personalized <strong>Internship Completion Certificate (PDF)</strong> is attached directly to this email. Recruiters and institutions can also verify this credential globally at any time using your Verification ID: <strong style="font-family: monospace;">${data.certificateId}</strong>.
                </p>

                <div style="padding-top: 4px;">
                  <a href="${verificationLink}" target="_blank" style="display: inline-block; padding: 11px 22px; background-color: #2563EB; color: #FFFFFF; font-size: 12px; font-weight: 700; border-radius: 999px; text-decoration: none;">
                    Verify Credential Online &rarr;
                  </a>
                </div>
              </div>

              <p style="font-size: 12px; line-height: 1.6; color: #64748B; margin: 0 0 22px 0;">
                <strong>Authenticity Note:</strong> This certificate acknowledges verified hands-on participation and deliverables completed at Wolvexis Technologies. Keep this email and the attached PDF for your career portfolio and LinkedIn credentials.
              </p>

              <!-- Sign-off matching onboarding template -->
              <div style="border-top: 1px solid #E2E8F0; padding-top: 18px; font-size: 13px; line-height: 1.6; color: #334155;">
                <p style="margin: 0 0 4px 0; font-weight: 600; color: #0F172A;">Best Regards,</p>
                <p style="margin: 0; font-weight: 700; color: #0B1F44;">Human Resources &amp; Internship Coordination Team</p>
                <p style="margin: 0; color: #475569;">Wolvexis Technologies</p>
                <p style="margin: 4px 0 0 0;">
                  <a href="mailto:hello@wolvexistechnologies.cloud" style="color: #2563EB;">hello@wolvexistechnologies.cloud</a> &bull;
                  <a href="https://www.wolvexistechnologies.cloud" style="color: #2563EB;">www.wolvexistechnologies.cloud</a>
                </p>
              </div>
            </td>
          </tr>

          <!-- Footer Note -->
          <tr>
            <td style="background-color: #F8FAFC; padding: 16px 36px; border-top: 1px solid #E2E8F0; text-align: center;">
              <p style="font-size: 11px; line-height: 1.5; color: #64748B; margin: 0;">
                Wolvexis Technologies &bull; Independent Software &amp; Digital Engineering Company &bull; Indore, India
              </p>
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

export interface AdminCustomEmailPayload {
  subject: string
  message: string
  senderLabel?: string
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export function renderAdminCustomEmail(data: AdminCustomEmailPayload) {
  const safeBody = escapeHtml(data.message).replace(/\r?\n/g, "<br>")
  const senderLabel = escapeHtml(data.senderLabel || "Wolvexis Technologies")

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(data.subject)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F6F8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #17191B;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #F4F6F8; padding: 36px 20px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 620px; background-color: #FFFFFF; border: 1px solid #E2E6EB; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);">
          <tr>
            <td style="background-color: #0B1F44; padding: 24px 32px; border-bottom: 3px solid #D4AF6A;">
              <div style="font-size: 10px; text-transform: uppercase; letter-spacing: 2px; color: #D4AF6A; font-weight: 700;">
                ${senderLabel}
              </div>
              <h1 style="margin: 6px 0 0 0; font-size: 18px; color: #FFFFFF; font-weight: 700;">
                ${escapeHtml(data.subject)}
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 32px; font-size: 14px; line-height: 1.7; color: #334155;">
              ${safeBody}
            </td>
          </tr>
          <tr>
            <td style="background-color: #F8FAFC; padding: 18px 32px; border-top: 1px solid #E2E6EB; font-size: 11px; color: #64748B;">
              Wolvexis Technologies &bull; Independent Software &amp; Digital Engineering Company<br>
              Indore, India &bull; <a href="https://www.wolvexistechnologies.cloud" style="color: #0B1F44; text-decoration: none;">www.wolvexistechnologies.cloud</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`

  return {
    subject: data.subject,
    html,
    text: data.message,
  }
}
