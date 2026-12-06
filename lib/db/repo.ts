import { connectToDatabase } from "./mongodb"
import Inquiry, { IInquiry } from "./models/inquiry"
import Job, { IJob } from "./models/job"
import Application, { IApplication, type ApplicationStatus } from "./models/application"
import MailLog from "./models/mail-log"
import Certificate from "./models/certificate"
import { fallbackStore, StoredInquiry, StoredJob, StoredApplication, StoredMailLog, StoredCertificate } from "./fallback-store"
import { INITIAL_JOBS } from "./seed-data"

export async function getInquiries(): Promise<StoredInquiry[]> {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const items = await Inquiry.find().sort({ createdAt: -1 }).lean()
      return items.map((item: any) => ({
        _id: String(item._id),
        referenceId: item.referenceId,
        name: item.name,
        email: item.email,
        company: item.company,
        service: item.service,
        budget: item.budget,
        message: item.message,
        status: item.status,
        notes: item.notes,
        createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : new Date().toISOString(),
        updatedAt: item.updatedAt ? new Date(item.updatedAt).toISOString() : new Date().toISOString(),
      }))
    } catch (e) {
      console.error("[DB Repo] Falling back to memory for inquiries:", e)
    }
  }
  return fallbackStore.inquiries
}

export async function createInquiry(data: Partial<StoredInquiry>): Promise<StoredInquiry> {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const doc = await Inquiry.create(data)
      return {
        _id: String(doc._id),
        referenceId: doc.referenceId,
        name: doc.name,
        email: doc.email,
        company: doc.company,
        service: doc.service,
        budget: doc.budget,
        message: doc.message,
        status: doc.status,
        notes: doc.notes,
        createdAt: doc.createdAt.toISOString(),
        updatedAt: doc.updatedAt.toISOString(),
      }
    } catch (e) {
      console.error("[DB Repo] Falling back to memory create inquiry:", e)
    }
  }
  const newInq: StoredInquiry = {
    _id: `inq-${Date.now()}`,
    referenceId: data.referenceId || `WVX-${Date.now().toString(36).toUpperCase()}`,
    name: data.name || "Anonymous",
    email: data.email || "",
    company: data.company,
    service: data.service || "General Inquiry",
    budget: data.budget,
    message: data.message || "",
    status: (data.status as any) || "new",
    notes: data.notes,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  fallbackStore.inquiries.unshift(newInq)
  return newInq
}

export async function updateInquiryStatus(
  id: string,
  status: "new" | "in_review" | "contacted" | "archived",
  notes?: string
) {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const update: any = { status }
      if (notes !== undefined) update.notes = notes
      const doc = await Inquiry.findByIdAndUpdate(id, update, { new: true })
      if (doc) return true
    } catch (e) {
      console.error("[DB Repo] Fallback update inquiry status:", e)
    }
  }
  const inq = fallbackStore.inquiries.find((i) => i._id === id || i.referenceId === id)
  if (inq) {
    inq.status = status
    if (notes !== undefined) inq.notes = notes
    inq.updatedAt = new Date().toISOString()
    return true
  }
  return false
}

export async function getJobs(onlyActive = false): Promise<StoredJob[]> {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const filter: { status?: "active" | "closed" } = onlyActive ? { status: "active" } : {}
      let items = await Job.find(filter).sort({ featured: -1, createdAt: -1 }).lean()
      if (items.length === 0) {
        // Auto-seed if collection is empty
        await Job.insertMany(INITIAL_JOBS)
        items = await Job.find(filter).sort({ featured: -1, createdAt: -1 }).lean()
      }
      return items.map((item: any) => ({
        _id: String(item._id),
        title: item.title,
        slug: item.slug,
        type: item.type,
        track: item.track,
        department: item.department,
        location: item.location,
        stipendOrSalary: item.stipendOrSalary,
        duration: item.duration,
        focus: item.focus,
        description: item.description,
        responsibilities: item.responsibilities,
        requirements: item.requirements,
        status: item.status,
        featured: item.featured,
        createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : new Date().toISOString(),
        updatedAt: item.updatedAt ? new Date(item.updatedAt).toISOString() : new Date().toISOString(),
      }))
    } catch (e) {
      console.error("[DB Repo] Fallback getJobs:", e)
    }
  }
  return onlyActive ? fallbackStore.jobs.filter((j) => j.status === "active") : fallbackStore.jobs
}

export async function createJob(data: any): Promise<StoredJob> {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const doc = await Job.create(data)
      return {
        ...data,
        _id: String(doc._id),
        createdAt: doc.createdAt.toISOString(),
        updatedAt: doc.updatedAt.toISOString(),
      }
    } catch (e) {
      console.error("[DB Repo] Fallback createJob:", e)
    }
  }
  const newJob: StoredJob = {
    ...data,
    _id: `job-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  fallbackStore.jobs.unshift(newJob)
  return newJob
}

export async function updateJobStatus(id: string, status: "active" | "closed") {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const doc = await Job.findByIdAndUpdate(id, { status }, { new: true })
      if (doc) return true
    } catch (e) {
      console.error("[DB Repo] Fallback updateJobStatus:", e)
    }
  }
  const job = fallbackStore.jobs.find((j) => j._id === id || j.slug === id)
  if (job) {
    job.status = status
    job.updatedAt = new Date().toISOString()
    return true
  }
  return false
}

export async function getApplications(): Promise<StoredApplication[]> {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const items = await Application.find().sort({ createdAt: -1 }).lean()
      return items.map(mapApplicationDoc)
    } catch (e) {
      console.error("[DB Repo] Fallback getApplications:", e)
    }
  }
  return fallbackStore.applications
}

export interface PaginatedApplicationsResult {
  applications: StoredApplication[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
  counts: {
    all: number
    submitted: number
    under_review: number
    interview: number
    accepted: number
    onboarded: number
    in_progress: number
    certificate_issued: number
    rejected: number
  }
}

function buildStatusCounts(items: Array<{ status: string }>) {
  const counts = {
    all: items.length,
    submitted: 0,
    under_review: 0,
    interview: 0,
    accepted: 0,
    onboarded: 0,
    in_progress: 0,
    certificate_issued: 0,
    rejected: 0,
  }
  for (const item of items) {
    if (item.status in counts && item.status !== "all") {
      counts[item.status as keyof typeof counts] += 1
    }
  }
  return counts
}

export async function getApplicationsPaginated(options: {
  page?: number
  limit?: number
  type?: string
  status?: string
  search?: string
} = {}): Promise<PaginatedApplicationsResult> {
  const limit = Math.min(100, Math.max(1, Math.floor(options.limit || 10)))
  const requestedPage = Math.max(1, Math.floor(options.page || 1))
  const type = options.type && options.type !== "all" ? options.type : undefined
  const status = options.status && options.status !== "all" ? options.status : undefined
  const search = options.search?.trim() || ""

  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const filter: Record<string, any> = {}
      if (type) filter.type = type
      if (status) filter.status = status
      if (search) {
        const regex = new RegExp(escapeRegExp(search), "i")
        filter.$or = [
          { name: regex },
          { email: regex },
          { roleTitle: regex },
          { referenceId: regex },
        ]
      }

      const [total, rawCounts] = await Promise.all([
        Application.countDocuments(filter),
        Application.aggregate([
          { $group: { _id: "$status", count: { $sum: 1 } } },
        ]),
      ])

      const totalPages = Math.max(1, Math.ceil(total / limit))
      const page = Math.min(requestedPage, totalPages)
      const skip = (page - 1) * limit

      const items = await Application.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()

      const counts = {
        all: 0,
        submitted: 0,
        under_review: 0,
        interview: 0,
        accepted: 0,
        onboarded: 0,
        in_progress: 0,
        certificate_issued: 0,
        rejected: 0,
      }
      for (const row of rawCounts) {
        counts.all += row.count
        if (row._id && row._id in counts && row._id !== "all") {
          counts[row._id as keyof typeof counts] = row.count
        }
      }

      return {
        applications: items.map(mapApplicationDoc),
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
        counts,
      }
    } catch (e) {
      console.error("[DB Repo] Fallback getApplicationsPaginated:", e)
    }
  }

  const allItems = fallbackStore.applications
  const filtered = allItems.filter((app) => {
    if (type && app.type !== type) return false
    if (status && app.status !== status) return false
    if (search) {
      const q = search.toLowerCase()
      return (
        app.name.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.roleTitle.toLowerCase().includes(q) ||
        app.referenceId.toLowerCase().includes(q)
      )
    }
    return true
  })

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const page = Math.min(requestedPage, totalPages)
  const skip = (page - 1) * limit

  return {
    applications: filtered.slice(skip, skip + limit),
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
    counts: buildStatusCounts(allItems),
  }
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export async function findApplicationByReferenceOrEmail(
  id?: string,
  email?: string
): Promise<{ application: StoredApplication | null; storageMode: "mongodb" | "memory" }> {
  const cleanId = id?.trim()
  const cleanEmail = email?.trim().toLowerCase()

  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const orConditions: any[] = []
      if (cleanId) {
        orConditions.push({
          referenceId: { $regex: new RegExp(`^${escapeRegExp(cleanId)}$`, "i") },
        })
        if (cleanId.match(/^[0-9a-fA-F]{24}$/)) {
          orConditions.push({ _id: cleanId })
        }
      }
      if (cleanEmail) {
        orConditions.push({ email: cleanEmail })
      }

      if (orConditions.length > 0) {
        const doc: any = await Application.findOne({ $or: orConditions })
          .sort({ createdAt: -1 })
          .lean()
        if (doc) {
          return {
            storageMode: "mongodb",
            application: {
              _id: String(doc._id),
              referenceId: doc.referenceId,
              jobId: doc.jobId,
              roleTitle: doc.roleTitle,
              type: doc.type,
              name: doc.name,
              email: doc.email,
              phone: doc.phone,
              portfolioUrl: doc.portfolioUrl,
              githubUrl: doc.githubUrl,
              linkedinUrl: doc.linkedinUrl,
              resumeUrl: doc.resumeUrl,
              coverLetter: doc.coverLetter,
              status: doc.status,
              internalNotes: doc.internalNotes,
              mentorAssigned: doc.mentorAssigned,
              internshipId: doc.internshipId,
              certificateId: doc.certificateId,
              createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
              updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : new Date().toISOString(),
            },
          }
        }
      }
      return { application: null, storageMode: "mongodb" }
    } catch (e) {
      console.error("[DB Repo] Fallback findApplicationByReferenceOrEmail:", e)
    }
  }

  const found =
    fallbackStore.applications.find((a) => {
      if (cleanId && a.referenceId.toLowerCase() === cleanId.toLowerCase()) return true
      if (cleanId && a._id === cleanId) return true
      if (cleanEmail && a.email.toLowerCase() === cleanEmail) return true
      return false
    }) || null

  return { application: found, storageMode: "memory" }
}

export async function createApplication(data: Partial<StoredApplication>): Promise<StoredApplication> {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const doc = await Application.create(data)
      return {
        _id: String(doc._id),
        referenceId: doc.referenceId,
        jobId: doc.jobId,
        roleTitle: doc.roleTitle,
        type: doc.type,
        name: doc.name,
        email: doc.email,
        phone: doc.phone,
        portfolioUrl: doc.portfolioUrl,
        githubUrl: doc.githubUrl,
        linkedinUrl: doc.linkedinUrl,
        resumeUrl: doc.resumeUrl,
        coverLetter: doc.coverLetter,
        status: doc.status,
        internalNotes: doc.internalNotes,
        mentorAssigned: doc.mentorAssigned,
        internshipId: doc.internshipId,
        certificateId: doc.certificateId,
        createdAt: doc.createdAt.toISOString(),
        updatedAt: doc.updatedAt.toISOString(),
      }
    } catch (e) {
      console.error("[DB Repo] Fallback createApplication:", e)
    }
  }
  const newApp: StoredApplication = {
    _id: `app-${Date.now()}`,
    referenceId: data.referenceId || `APP-${Date.now().toString(36).toUpperCase()}`,
    jobId: data.jobId,
    roleTitle: data.roleTitle || "General Application",
    type: (data.type as any) || "internship",
    name: data.name || "Anonymous Applicant",
    email: data.email || "",
    phone: data.phone,
    portfolioUrl: data.portfolioUrl,
    githubUrl: data.githubUrl,
    linkedinUrl: data.linkedinUrl,
    resumeUrl: data.resumeUrl || "https://example.com/resume",
    coverLetter: data.coverLetter,
    status: (data.status as any) || "submitted",
    internalNotes: data.internalNotes,
    mentorAssigned: data.mentorAssigned,
    internshipId: data.internshipId,
    certificateId: data.certificateId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  fallbackStore.applications.unshift(newApp)
  return newApp
}

export type EditableApplicationFields = Partial<
  Pick<
    StoredApplication,
    | "roleTitle"
    | "type"
    | "name"
    | "email"
    | "phone"
    | "portfolioUrl"
    | "githubUrl"
    | "linkedinUrl"
    | "resumeUrl"
    | "coverLetter"
    | "status"
    | "internalNotes"
    | "mentorAssigned"
    | "internshipId"
    | "certificateId"
  >
>

function mapApplicationDoc(doc: any): StoredApplication {
  return {
    _id: String(doc._id),
    referenceId: doc.referenceId,
    jobId: doc.jobId,
    roleTitle: doc.roleTitle,
    type: doc.type,
    name: doc.name,
    email: doc.email,
    phone: doc.phone,
    portfolioUrl: doc.portfolioUrl,
    githubUrl: doc.githubUrl,
    linkedinUrl: doc.linkedinUrl,
    resumeUrl: doc.resumeUrl,
    coverLetter: doc.coverLetter,
    status: doc.status,
    internalNotes: doc.internalNotes,
    mentorAssigned: doc.mentorAssigned,
    internshipId: doc.internshipId,
    certificateId: doc.certificateId,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : new Date().toISOString(),
  }
}

export async function updateApplicationDetails(
  id: string,
  updates: EditableApplicationFields
): Promise<StoredApplication | null> {
  const cleanUpdates: Record<string, unknown> = {}
  const allowedKeys: (keyof EditableApplicationFields)[] = [
    "roleTitle",
    "type",
    "name",
    "email",
    "phone",
    "portfolioUrl",
    "githubUrl",
    "linkedinUrl",
    "resumeUrl",
    "coverLetter",
    "status",
    "internalNotes",
    "mentorAssigned",
    "internshipId",
    "certificateId",
  ]

  for (const key of allowedKeys) {
    if (updates[key] !== undefined) {
      cleanUpdates[key] = updates[key]
    }
  }

  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const query = id.match(/^[0-9a-fA-F]{24}$/) ? { _id: id } : { referenceId: id }
      const doc = await Application.findOneAndUpdate(query, { $set: cleanUpdates }, { new: true, runValidators: true }).lean()
      if (doc) return mapApplicationDoc(doc)
    } catch (e) {
      console.error("[DB Repo] Fallback updateApplicationDetails:", e)
    }
  }

  const app = fallbackStore.applications.find((a) => a._id === id || a.referenceId === id)
  if (app) {
    Object.assign(app, cleanUpdates, { updatedAt: new Date().toISOString() })
    return app
  }
  return null
}

export async function updateApplicationStatus(
  id: string,
  status: ApplicationStatus,
  mentorAssigned?: string,
  internalNotes?: string
) {
  const updates: EditableApplicationFields = { status }
  if (mentorAssigned !== undefined) updates.mentorAssigned = mentorAssigned
  if (internalNotes !== undefined) updates.internalNotes = internalNotes
  const updated = await updateApplicationDetails(id, updates)
  return Boolean(updated)
}

export async function seedJobsToDatabase() {
  const db = await connectToDatabase()
  if (db.isConnected) {
    // Ensure all MongoDB collections and schema indexes exist on the cluster
    await Promise.allSettled([
      Inquiry.createCollection(),
      Job.createCollection(),
      Application.createCollection(),
      MailLog.createCollection(),
      Certificate.createCollection(),
    ])
    await Promise.allSettled([
      Inquiry.syncIndexes(),
      Job.syncIndexes(),
      Application.syncIndexes(),
      MailLog.syncIndexes(),
      Certificate.syncIndexes(),
    ])

    const existing = await Job.countDocuments()
    if (existing === 0) {
      await Job.insertMany(INITIAL_JOBS)
      return { success: true, count: INITIAL_JOBS.length, mode: "mongodb", collectionsSynced: true }
    }
    return { success: true, message: "Jobs already seeded", count: existing, mode: "mongodb", collectionsSynced: true }
  }
  return { success: false, error: db.error, isPlaceholder: db.isPlaceholder, count: fallbackStore.jobs.length, mode: "memory" }
}

function formatCertificateDoc(item: any): StoredCertificate {
  return {
    _id: String(item._id),
    certificateId: item.certificateId,
    candidateName: item.candidateName,
    candidateEmail: item.candidateEmail,
    type: item.type || "Internship Completion Certificate",
    trackTitle: item.trackTitle,
    mentorName: item.mentorName || "Senior Engineering Lead",
    skillsVerified: item.skillsVerified,
    issuedOn: item.issuedOn,
    status: item.status || "Verified Authentic",
    applicationRefId: item.applicationRefId,
    createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : new Date().toISOString(),
    updatedAt: item.updatedAt ? new Date(item.updatedAt).toISOString() : new Date().toISOString(),
  }
}

export async function createCertificate(data: Partial<StoredCertificate>): Promise<StoredCertificate> {
  const cleanId = (data.certificateId || `WVX-2026-${Date.now().toString(36).toUpperCase()}`).trim().toUpperCase()
  const payload = {
    certificateId: cleanId,
    candidateName: data.candidateName || "Candidate",
    candidateEmail: (data.candidateEmail || "").trim().toLowerCase(),
    type: data.type || "Internship Completion Certificate",
    trackTitle: data.trackTitle || "Software Engineering Track",
    mentorName: data.mentorName || "Senior Engineering Lead",
    skillsVerified: data.skillsVerified || "",
    issuedOn: data.issuedOn || new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
    status: (data.status as "Verified Authentic" | "Revoked") || "Verified Authentic",
    applicationRefId: data.applicationRefId,
  }

  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const doc = await Certificate.findOneAndUpdate(
        { certificateId: cleanId },
        { $set: payload },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      )
      return formatCertificateDoc(doc)
    } catch (e) {
      console.error("[DB Repo] Falling back to memory createCertificate:", e)
    }
  }

  const now = new Date().toISOString()
  const newCert: StoredCertificate = {
    _id: `cert-${Date.now()}`,
    ...payload,
    createdAt: now,
    updatedAt: now,
  }
  if (!fallbackStore.certificates) fallbackStore.certificates = []
  const idx = fallbackStore.certificates.findIndex((c) => c.certificateId.toUpperCase() === cleanId)
  if (idx >= 0) {
    fallbackStore.certificates[idx] = { ...fallbackStore.certificates[idx], ...newCert }
  } else {
    fallbackStore.certificates.unshift(newCert)
  }
  return newCert
}

export async function findCertificateById(
  certificateId: string
): Promise<{ certificate: StoredCertificate | null; storageMode: "mongodb" | "memory" }> {
  const cleanId = certificateId.trim().toUpperCase()
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const doc = await Certificate.findOne({ certificateId: cleanId }).lean()
      return {
        certificate: doc ? formatCertificateDoc(doc) : null,
        storageMode: "mongodb",
      }
    } catch (e) {
      console.error("[DB Repo] Fallback findCertificateById:", e)
    }
  }

  const found =
    (fallbackStore.certificates || []).find(
      (c) => c.certificateId.toUpperCase() === cleanId
    ) || null
  return { certificate: found, storageMode: "memory" }
}

function formatMailLogDoc(item: any): StoredMailLog {
  return {
    _id: String(item._id),
    resendId: item.resendId,
    from: item.from,
    to: item.to || [],
    cc: item.cc || [],
    bcc: item.bcc || [],
    replyTo: item.replyTo,
    subject: item.subject,
    bodyPreview: item.bodyPreview,
    attachments: (item.attachments || []).map((att: any) => ({
      filename: att.filename,
      size: att.size,
      contentType: att.contentType,
    })),
    status: item.status || "sent",
    error: item.error,
    sentBy: item.sentBy,
    createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : new Date().toISOString(),
    updatedAt: item.updatedAt ? new Date(item.updatedAt).toISOString() : new Date().toISOString(),
  }
}

export async function getMailLogs(limit = 50): Promise<StoredMailLog[]> {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const items = await MailLog.find().sort({ createdAt: -1 }).limit(limit).lean()
      return items.map(formatMailLogDoc)
    } catch (e) {
      console.error("[DB Repo] Falling back to memory for mail logs:", e)
    }
  }
  return (fallbackStore.mailLogs || []).slice(0, limit)
}

export async function getMailLogById(id: string): Promise<StoredMailLog | null> {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const item = await MailLog.findOne({
        $or: [{ resendId: id }, ...(id.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: id }] : [])],
      }).lean()
      if (item) return formatMailLogDoc(item)
    } catch (e) {
      console.error("[DB Repo] Fallback getMailLogById:", e)
    }
  }
  return (
    (fallbackStore.mailLogs || []).find((m) => m._id === id || m.resendId === id) || null
  )
}

export async function createMailLog(data: Partial<StoredMailLog>): Promise<StoredMailLog> {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const doc = await MailLog.create(data)
      return formatMailLogDoc(doc)
    } catch (e) {
      console.error("[DB Repo] Falling back to memory createMailLog:", e)
    }
  }
  const now = new Date().toISOString()
  const newLog: StoredMailLog = {
    _id: `mail-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    resendId: data.resendId,
    from: data.from || "",
    to: data.to || [],
    cc: data.cc || [],
    bcc: data.bcc || [],
    replyTo: data.replyTo,
    subject: data.subject || "(No Subject)",
    bodyPreview: data.bodyPreview || "",
    attachments: data.attachments || [],
    status: data.status || "sent",
    error: data.error,
    sentBy: data.sentBy,
    createdAt: now,
    updatedAt: now,
  }
  if (!fallbackStore.mailLogs) fallbackStore.mailLogs = []
  fallbackStore.mailLogs.unshift(newLog)
  return newLog
}
