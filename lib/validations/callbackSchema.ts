import { z } from "zod";

export const callbackSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  queryFor: z.string().min(1, "Please select a service"),
});

export type CallbackFormData = z.infer<typeof callbackSchema>;
