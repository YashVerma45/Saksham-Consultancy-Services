"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import {
  callbackSchema,
  type CallbackFormData,
} from "@/lib/validations/callbackSchema";
import { SERVICE_OPTIONS } from "@/lib/constants";
import { useCallbackPopup } from "@/components/providers/CallbackProvider";

interface CallbackPopupProps {
  autoShow?: boolean;
}

const CALLBACK_AUTO_SHOWN_KEY = "saksham_callback_auto_shown";

export function CallbackPopup({ autoShow = false }: CallbackPopupProps) {
  const { isOpen, closeCallback } = useCallbackPopup();
  const [shown, setShown] = useState(false);
  const [autoShowSeen, setAutoShowSeen] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CallbackFormData>({
    resolver: zodResolver(callbackSchema),
  });

  useEffect(() => {
    if (!autoShow || shown || autoShowSeen) return;
    if (window.localStorage.getItem(CALLBACK_AUTO_SHOWN_KEY) === "true") {
      setAutoShowSeen(true);
      return;
    }

    const timer = setTimeout(() => {
      setShown(true);
      setAutoShowSeen(true);
      window.localStorage.setItem(CALLBACK_AUTO_SHOWN_KEY, "true");
    }, 1400);
    return () => clearTimeout(timer);
  }, [autoShow, shown, autoShowSeen]);

  const visible = isOpen || (autoShow && shown && !success);

  const handleClose = () => {
    closeCallback();
    setShown(false);
    setSuccess(false);
  };

  const onSubmit = async (data: CallbackFormData) => {
    const res = await fetch("/api/callback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      setSuccess(true);
      reset();
      setTimeout(() => {
        handleClose();
      }, 2000);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/84 p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="relative w-full max-w-md border border-border bg-dark2 p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-4 top-4 text-text-dim hover:text-gold"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <h3 className="mb-2 font-display text-2xl font-semibold text-text">
              Request a <em className="text-gold">Callback</em>
            </h3>
            <p className="mb-6 font-body text-sm text-text-dim">
              Leave your details and we will call you back within 24 hours.
            </p>
            {success ? (
              <p className="font-body text-sm text-gold">
                Thank you! We will contact you shortly.
              </p>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <input
                    {...register("name")}
                    placeholder="Full Name"
                    className="input-field"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <input
                    {...register("phone")}
                    placeholder="Phone Number"
                    className="input-field"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <select {...register("queryFor")} className="input-field">
                    <option value="">Query For</option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.queryFor && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.queryFor.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full border border-gold bg-gold py-3 font-body text-[11px] uppercase tracking-[3px] text-black hover:bg-gold-light disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Request Callback"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
