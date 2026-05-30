import mongoose, { Schema, models, model } from "mongoose";

export interface ICallbackRequest {
  name: string;
  phone: string;
  queryFor: string;
  requestedAt: Date;
  status: "pending" | "called" | "done";
}

const CallbackRequestSchema = new Schema<ICallbackRequest>({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  queryFor: { type: String, required: true },
  requestedAt: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ["pending", "called", "done"],
    default: "pending",
  },
});

export const CallbackRequest =
  models.CallbackRequest ||
  model<ICallbackRequest>("CallbackRequest", CallbackRequestSchema);
