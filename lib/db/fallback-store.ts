import type { ApplicationStatus } from "./models/application"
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
  status: ApplicationStatus
  internalNotes?: string
  mentorAssigned?: string
  internshipId?: string
  certificateId?: string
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

export interface StoredCertificate {
  _id: string
  certificateId: string
  candidateName: string
  candidateEmail: string
  type: string
  trackTitle: string
  mentorName: string
  skillsVerified?: string
  issuedOn: string
  status: "Verified Authentic" | "Revoked"
  applicationRefId?: string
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
        certificates?: StoredCertificate[]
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
    certificates: [
      {
        _id: "cert-1",
        certificateId: "WVX-2026-INT-10492",
        candidateName: "Arjun Verma",
        candidateEmail: "arjun.verma@example.com",
        type: "Internship Completion Certificate",
        trackTitle: "Full-Stack Enterprise Systems & Microservices",
        mentorName: "Engineering Practice Lead",
        skillsVerified: "Next.js, TypeScript, Microservices, PostgreSQL",
        issuedOn: "January 15, 2026",
        status: "Verified Authentic",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        _id: "cert-2",
        certificateId: "WVX-2026-PRJ-08241",
        candidateName: "Pooja Sharma",
        candidateEmail: "pooja.sharma@example.com",
        type: "Project Completion Certificate",
        trackTitle: "Distributed Database & Queue Architecture",
        mentorName: "Backend Systems Lead",
        skillsVerified: "MongoDB, Redis, Node.js, Distributed Queues",
        issuedOn: "February 20, 2026",
        status: "Verified Authentic",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        _id: "cert-3",
        certificateId: "WVX-DEMO-2026",
        candidateName: "Demonstration Candidate",
        candidateEmail: "demo@wolvexistechnologies.cloud",
        type: "Internship Completion Certificate",
        trackTitle: "Web Application Engineering (Next.js & MongoDB)",
        mentorName: "Senior Technical Mentor",
        skillsVerified: "React 19, Next.js App Router, Mongoose, Tailwind CSS",
        issuedOn: "November 2025",
        status: "Verified Authentic",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ],
  }
}

if (!global.__memoryStore.mailLogs) {
  global.__memoryStore.mailLogs = []
}

if (!global.__memoryStore.certificates) {
  global.__memoryStore.certificates = []
}

export const fallbackStore = global.__memoryStore
