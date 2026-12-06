import mongoose, { Schema, Document, Model } from "mongoose"

export type ApplicationStatus =
  | "submitted"
  | "under_review"
  | "interview"
  | "accepted"
  | "onboarded"
  | "in_progress"
  | "certificate_issued"
  | "rejected"

export interface IApplication extends Document {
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
  createdAt: Date
  updatedAt: Date
}

const ApplicationSchema: Schema = new Schema<IApplication>(
  {
    referenceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    jobId: {
      type: String,
      trim: true,
    },
    roleTitle: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["job", "internship"],
      required: true,
      default: "internship",
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    portfolioUrl: {
      type: String,
      trim: true,
    },
    githubUrl: {
      type: String,
      trim: true,
    },
    linkedinUrl: {
      type: String,
      trim: true,
    },
    resumeUrl: {
      type: String,
      required: true,
      trim: true,
    },
    coverLetter: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: [
        "submitted",
        "under_review",
        "interview",
        "accepted",
        "onboarded",
        "in_progress",
        "certificate_issued",
        "rejected",
      ],
      default: "submitted",
    },
    internalNotes: {
      type: String,
      trim: true,
    },
    mentorAssigned: {
      type: String,
      trim: true,
    },
    internshipId: {
      type: String,
      trim: true,
    },
    certificateId: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
)

ApplicationSchema.index({ email: 1, createdAt: -1 })
ApplicationSchema.index({ status: 1 })

export const Application: Model<IApplication> =
  mongoose.models.Application || mongoose.model<IApplication>("Application", ApplicationSchema)

export default Application
