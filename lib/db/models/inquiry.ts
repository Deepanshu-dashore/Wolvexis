import mongoose, { Schema, Document, Model } from "mongoose"

export interface IInquiry extends Document {
  referenceId: string
  name: string
  email: string
  company?: string
  service: string
  budget?: string
  message: string
  status: "new" | "in_review" | "contacted" | "archived"
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const InquirySchema: Schema = new Schema<IInquiry>(
  {
    referenceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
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
    company: {
      type: String,
      trim: true,
    },
    service: {
      type: String,
      required: true,
      trim: true,
    },
    budget: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["new", "in_review", "contacted", "archived"],
      default: "new",
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
)

InquirySchema.index({ status: 1, createdAt: -1 })

export const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema)

export default Inquiry
