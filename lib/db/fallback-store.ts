import { INITIAL_JOBS, SeedJob } from "./seed-data"

export interface StoredInquiry {
  _id: string
  referenceId: string
  name: string
  email: string
  company?: string
  service: string
  budget?: string
  message: string
  status: "new" | "in_review" | "contacted" | "archived"
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface StoredJob extends SeedJob {
  _id: string
  createdAt: string
  updatedAt: string
}

export interface StoredApplication {
  _id: string
  referenceId: string
  jobId?: string
  roleTitle: string
  type: "job" | "internship"
  name: string
  email: string
  phone?: string
  portfolioUrl?: string
  githubUrl?: string
  linkedinUrl?: string
  resumeUrl: string
  coverLetter?: string
  status: "submitted" | "under_review" | "interview" | "accepted" | "rejected"
  internalNotes?: string
  mentorAssigned?: string
  createdAt: string
  updatedAt: string
}

export interface StoredMailAttachmentMeta {
  filename: string
  size: number
  contentType?: string
}

export interface StoredMailLog {
  _id: string
  resendId?: string
  from: string
  to: string[]
  cc?: string[]
  bcc?: string[]
  replyTo?: string
  subject: string
  bodyPreview: string
  attachments: StoredMailAttachmentMeta[]
  status: "sent" | "failed"
  error?: string
  sentBy?: string
  createdAt: string
  updatedAt: string
}

declare global {
  // eslint-disable-next-line no-var
  var __memoryStore:
    | {
        inquiries: StoredInquiry[]
        jobs: StoredJob[]
        applications: StoredApplication[]
        mailLogs?: StoredMailLog[]
      }
    | undefined
}

if (!global.__memoryStore) {
  global.__memoryStore = {
    inquiries: [
      {
        _id: "inq-1",
        referenceId: "WVX-202611-SAMPLE",
        name: "Acme Retail Enterprises",
        email: "operations@acmeretail.com",
        company: "Acme Retail",
        service: "Enterprise Systems",
        budget: "$5,000 - $15,000",
        message: "We need an offline-first POS and inventory synchronization system across 12 commercial store counters.",
        status: "new",
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      },
    ],
    jobs: INITIAL_JOBS.map((j, index) => ({
      ...j,
      _id: `job-${index + 1}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })),
    applications: [
      {
        _id: "app-1",
        referenceId: "APP-SAMPLE-01",
        roleTitle: "Engineering Intern (Full-Stack / TypeScript)",
        type: "internship",
        name: "Aman Sharma",
        email: "aman.dev@example.com",
        phone: "+91 98765 43210",
        githubUrl: "https://github.com/example",
        resumeUrl: "https://drive.google.com/sample-resume",
        coverLetter: "I've been building Next.js and PostgreSQL projects and want to contribute to production architectures at Wolvexis.",
        status: "submitted",
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
        updatedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      },
    ],
    mailLogs: [],
  }
}

if (!global.__memoryStore.mailLogs) {
  global.__memoryStore.mailLogs = []
}

export const fallbackStore = global.__memoryStore
