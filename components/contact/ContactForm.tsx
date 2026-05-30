"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactSchema,
  type ContactFormData,
} from "@/lib/validations/contactSchema";
import { SERVICE_OPTIONS } from "@/lib/constants";

export function ContactForm() {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (json.success) {
      setSuccess(true);
      reset();
    }
  };

  return (
    <div className="border border-border bg-dark2 p-8 md:p-10">
      <h2 className="mb-2 font-display text-3xl font-light text-text">
        Send Us a <em className="text-gold">Message</em>
      </h2>
      <p className="mb-8 font-body text-sm text-text-dim">
        Fill out the form and we&apos;ll get back to you within 24 hours.
      </p>

      {success ? (
        <p className="border border-gold p-4 font-body text-sm text-gold">
          Thank you! Your message has been submitted successfully. We will contact
          you soon.
        </p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <input {...register("name")} placeholder="Full Name" className="input-field" />
              {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
            </div>
            <div>
              <input {...register("phone")} placeholder="Phone Number" className="input-field" />
              {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
            </div>
          </div>
          <div>
            <input {...register("email")} type="email" placeholder="Email Address" className="input-field" />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
          </div>
          <div>
            <select {...register("serviceNeeded")} className="input-field">
              <option value="">Service Needed</option>
              {SERVICE_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.serviceNeeded && <p className="mt-1 text-xs text-red-400">{errors.serviceNeeded.message}</p>}
          </div>
          <div>
            <textarea {...register("message")} rows={5} placeholder="Your Message" className="input-field resize-none" />
            {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full border border-gold bg-gold py-3 font-body text-[11px] uppercase tracking-[3px] text-black hover:bg-gold-light disabled:opacity-50"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      )}
    </div>
  );
}
