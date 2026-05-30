"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SectionTag } from "@/components/ui/SectionTag";
import { SectionTitle } from "@/components/ui/SectionTitle";

const TESTIMONIALS = [
  {
    quote:
      "Saksham transformed our business operations. Their management consulting team delivered results beyond our expectations.",
    name: "Rajesh Kumar",
    role: "CEO, TechVentures Pvt Ltd",
    initial: "R",
  },
  {
    quote:
      "From GST registration to financial planning — they handled everything seamlessly. Highly recommended for startups.",
    name: "Priya Sharma",
    role: "Founder, GreenLeaf Organics",
    initial: "P",
  },
  {
    quote:
      "Their resume building service helped me land a role at a Fortune 500 company. Professional, thorough, and worth every rupee.",
    name: "Amit Verma",
    role: "Senior Analyst, MNC",
    initial: "A",
  },
];

export function Testimonials() {
  return (
    <section className="section-padding bg-dark2">
      <div className="max-content mb-12 text-center">
        <SectionTag>Testimonials</SectionTag>
        <SectionTitle>
          What Our <strong className="font-semibold">Clients</strong> Say
        </SectionTitle>
      </div>
      <div className="max-content grid grid-cols-1 gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative border border-border bg-dark p-8"
          >
            <span className="pointer-events-none absolute right-4 top-2 font-display text-8xl text-gold/10">
              &ldquo;
            </span>
            <div className="mb-4 flex gap-1">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} size={14} className="fill-gold text-gold" />
              ))}
            </div>
            <p className="relative z-10 mb-6 font-display text-base italic leading-relaxed text-text">
              {t.quote}
            </p>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-gold font-display text-gold">
                {t.initial}
              </div>
              <div>
                <p className="font-body text-sm font-medium text-text">{t.name}</p>
                <p className="font-body text-xs text-text-dim">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
