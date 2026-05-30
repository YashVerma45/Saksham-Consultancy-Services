import mongoose, { Schema, models, model } from "mongoose";

export interface IContactSubmission {
  name: string;
  phone: string;
  email: string;
  serviceNeeded: string;
  message: string;
  submittedAt: Date;
  status: "new" | "read" | "resolved";
}

const ContactSubmissionSchema = new Schema<IContactSubmission>({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  serviceNeeded: { type: String, required: true },
  message: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ["new", "read", "resolved"],
    default: "new",
  },
});

export const ContactSubmission =
  models.ContactSubmission ||
  model<IContactSubmission>("ContactSubmission", ContactSubmissionSchema);
