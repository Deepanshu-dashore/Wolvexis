import { connectToDatabase } from "./mongodb"
import Inquiry, { IInquiry } from "./models/inquiry"
import Job, { IJob } from "./models/job"
import Application, { IApplication } from "./models/application"
import MailLog from "./models/mail-log"
import { fallbackStore, StoredInquiry, StoredJob, StoredApplication, StoredMailLog } from "./fallback-store"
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
      return items.map((item: any) => ({
        _id: String(item._id),
        referenceId: item.referenceId,
        jobId: item.jobId,
        roleTitle: item.roleTitle,
        type: item.type,
        name: item.name,
        email: item.email,
        phone: item.phone,
        portfolioUrl: item.portfolioUrl,
        githubUrl: item.githubUrl,
        linkedinUrl: item.linkedinUrl,
        resumeUrl: item.resumeUrl,
        coverLetter: item.coverLetter,
        status: item.status,
        internalNotes: item.internalNotes,
        mentorAssigned: item.mentorAssigned,
        createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : new Date().toISOString(),
        updatedAt: item.updatedAt ? new Date(item.updatedAt).toISOString() : new Date().toISOString(),
      }))
    } catch (e) {
      console.error("[DB Repo] Fallback getApplications:", e)
    }
  }
  return fallbackStore.applications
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
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  fallbackStore.applications.unshift(newApp)
  return newApp
}

export async function updateApplicationStatus(
  id: string,
  status: "submitted" | "under_review" | "interview" | "accepted" | "rejected",
  mentorAssigned?: string,
  internalNotes?: string
) {
  const db = await connectToDatabase()
  if (db.isConnected) {
    try {
      const update: any = { status }
      if (mentorAssigned) update.mentorAssigned = mentorAssigned
      if (internalNotes) update.internalNotes = internalNotes
      const doc = await Application.findByIdAndUpdate(id, update, { new: true })
      if (doc) return true
    } catch (e) {
      console.error("[DB Repo] Fallback updateApplicationStatus:", e)
    }
  }
  const app = fallbackStore.applications.find((a) => a._id === id || a.referenceId === id)
  if (app) {
    app.status = status
    if (mentorAssigned) app.mentorAssigned = mentorAssigned
    if (internalNotes) app.internalNotes = internalNotes
    app.updatedAt = new Date().toISOString()
    return true
  }
  return false
}

export async function seedJobsToDatabase() {
  const db = await connectToDatabase()
  if (db.isConnected) {
    const existing = await Job.countDocuments()
    if (existing === 0) {
      await Job.insertMany(INITIAL_JOBS)
      return { success: true, count: INITIAL_JOBS.length, mode: "mongodb" }
    }
    return { success: true, message: "Jobs already seeded", count: existing, mode: "mongodb" }
  }
  return { success: true, count: fallbackStore.jobs.length, mode: "memory" }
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
