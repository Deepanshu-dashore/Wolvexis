import mongoose, { Schema, Document, Model } from "mongoose"

export interface ICertificate extends Document {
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
  createdAt: Date
  updatedAt: Date
}

const CertificateSchema: Schema = new Schema<ICertificate>(
  {
    certificateId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    candidateName: {
      type: String,
      required: true,
      trim: true,
    },
    candidateEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    type: {
      type: String,
      default: "Internship Completion Certificate",
      trim: true,
    },
    trackTitle: {
      type: String,
      required: true,
      trim: true,
    },
    mentorName: {
      type: String,
      default: "Senior Engineering Lead",
      trim: true,
    },
    skillsVerified: {
      type: String,
      trim: true,
    },
    issuedOn: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["Verified Authentic", "Revoked"],
      default: "Verified Authentic",
    },
    applicationRefId: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
)

CertificateSchema.index({ candidateEmail: 1, createdAt: -1 })

export const Certificate: Model<ICertificate> =
  mongoose.models.Certificate ||
  mongoose.model<ICertificate>("Certificate", CertificateSchema)

export default Certificate
