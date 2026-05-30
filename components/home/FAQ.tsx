"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GoldButton } from "@/components/ui/GoldButton";

const FAQS = [
  {
    q: "What services does Saksham Consultancy offer?",
    a: "We offer eight core services: Management Consulting, Financial Advisory, IT Services, Business Registration, Resume Building, HR & Recruitment, Real Estate, and Insurance & Banking.",
  },
  {
    q: "Where is Saksham Consultancy located?",
    a: "We are headquartered in Lucknow, Uttar Pradesh, and serve clients across 15+ cities pan-India through our network of associates and digital delivery channels.",
  },
  {
    q: "How do I get started with your services?",
    a: "Simply fill out our contact form, request a callback, or reach us via WhatsApp. Our team will schedule a free initial consultation within 24 hours.",
  },
  {
    q: "Do you work with startups and small businesses?",
    a: "Absolutely. We have dedicated packages for startups, SMEs, and established enterprises — with transparent pricing tailored to your scale and needs.",
  },
  {
    q: "What makes Saksham different from other consultancies?",
    a: "Our holistic eight-domain expertise, client-first approach, proven track record of 500+ clients, and pan-India network set us apart in the consultancy landscape.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding bg-black">
      <div className="max-content grid grid-cols-1 gap-16 lg:grid-cols-2">
        <div>
          <SectionTag>FAQ</SectionTag>
          <SectionTitle className="mb-4">
            Frequently Asked <strong className="font-semibold">Questions</strong>
          </SectionTitle>
          <p className="mb-8 font-body text-sm text-text-dim">
            Have more questions? Our team is ready to help you find the right solution.
          </p>
          <GoldButton href="/contact">Contact Us</GoldButton>
        </div>
        <div className="space-y-0">
          {FAQS.map((faq, i) => (
            <div key={i} className="border-b border-border">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span
                  className={`pr-4 font-body text-sm transition-colors ${
                    open === i ? "text-gold" : "text-text"
                  }`}
                >
                  {faq.q}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center border border-border text-gold transition-transform ${
                    open === i ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 font-body text-sm leading-relaxed text-text-dim">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
