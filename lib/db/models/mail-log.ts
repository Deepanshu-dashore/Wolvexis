import mongoose, { Schema, Document, Model } from "mongoose"

export interface IMailAttachmentMeta {
  filename: string
  size: number
  contentType?: string
}

export interface IMailLog extends Document {
  resendId?: string
  from: string
  to: string[]
  cc?: string[]
  bcc?: string[]
  replyTo?: string
  subject: string
  bodyPreview: string
  attachments: IMailAttachmentMeta[]
  status: "sent" | "failed"
  error?: string
  sentBy?: string
  createdAt: Date
  updatedAt: Date
}

const MailLogSchema: Schema = new Schema<IMailLog>(
  {
    resendId: {
      type: String,
      trim: true,
    },
    from: {
      type: String,
      required: true,
      trim: true,
    },
    to: {
      type: [String],
      required: true,
    },
    cc: {
      type: [String],
      default: [],
    },
    bcc: {
      type: [String],
      default: [],
    },
    replyTo: {
      type: String,
      trim: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    bodyPreview: {
      type: String,
      required: true,
    },
    attachments: [
      {
        filename: { type: String, required: true },
        size: { type: Number, required: true },
        contentType: { type: String },
      },
    ],
    status: {
      type: String,
      enum: ["sent", "failed"],
      default: "sent",
    },
    error: {
      type: String,
    },
    sentBy: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
)

MailLogSchema.index({ createdAt: -1 })

const MailLog: Model<IMailLog> =
  mongoose.models.MailLog || mongoose.model<IMailLog>("MailLog", MailLogSchema)

export default MailLog
