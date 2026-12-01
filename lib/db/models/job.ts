import mongoose, { Schema, Document, Model } from "mongoose"

export interface IJob extends Document {
  title: string
  slug: string
  type: "Full-Time" | "Internship" | "Part-Time" | "Contract"
  track: string
  department: string
  location: string
  stipendOrSalary?: string
  duration?: string
  focus: string
  description: string
  responsibilities: string[]
  requirements: string[]
  status: "active" | "closed"
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

const JobSchema: Schema = new Schema<IJob>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    type: {
      type: String,
      enum: ["Full-Time", "Internship", "Part-Time", "Contract"],
      required: true,
      default: "Full-Time",
    },
    track: {
      type: String,
      required: true,
      default: "Engineering",
      trim: true,
    },
    department: {
      type: String,
      required: true,
      default: "Engineering",
      trim: true,
    },
    location: {
      type: String,
      required: true,
      default: "Indore / Hybrid / Remote",
      trim: true,
    },
    stipendOrSalary: {
      type: String,
      trim: true,
    },
    duration: {
      type: String,
      trim: true,
    },
    focus: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    requirements: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["active", "closed"],
      default: "active",
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
)

JobSchema.index({ status: 1, featured: -1, createdAt: -1 })

export const Job: Model<IJob> =
  mongoose.models.Job || mongoose.model<IJob>("Job", JobSchema)

export default Job
