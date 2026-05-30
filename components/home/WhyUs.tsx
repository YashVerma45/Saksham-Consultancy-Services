"use client";

import { motion } from "framer-motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { SectionTitle } from "@/components/ui/SectionTitle";

const REASONS = [
  {
    num: "01",
    title: "Holistic Expertise",
    desc: "Eight service domains under one roof — no need to juggle multiple vendors.",
  },
  {
    num: "02",
    title: "Client-First Approach",
    desc: "Every strategy is tailored to your unique goals, industry, and growth stage.",
  },
  {
    num: "03",
    title: "Proven Track Record",
    desc: "500+ satisfied clients across 15+ cities with measurable business outcomes.",
  },
  {
    num: "04",
    title: "Pan-India Network",
    desc: "Based in Lucknow with reach and resources to serve clients nationwide.",
  },
];

export function WhyUs() {
  return (
    <section className="section-padding bg-black">
      <div className="max-content grid grid-cols-1 gap-16 lg:grid-cols-2">
        <div>
          <SectionTag>Why Saksham</SectionTag>
          <SectionTitle className="mb-4">
            Why Choose <strong className="font-semibold">Us</strong>
          </SectionTitle>
          <p className="mb-10 max-w-md font-body text-sm leading-relaxed text-text-dim">
            We combine deep industry knowledge with a relentless focus on your
            success — delivering premium consultancy that feels personal.
          </p>
          <div className="grid grid-cols-1 gap-px bg-gold sm:grid-cols-2">
            {REASONS.map((r, i) => (
              <motion.div
                key={r.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-hover-top bg-dark2 p-6"
              >
                <span className="mb-3 block font-display text-5xl font-light text-gold/20">
                  {r.num}
                </span>
                <h3 className="mb-2 font-display text-lg font-semibold text-text">
                  {r.title}
                </h3>
                <p className="font-body text-sm text-text-dim">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[400px]">
          <div className="relative z-10 border border-border bg-dark2 p-10">
            <h3 className="mb-4 font-display text-2xl font-semibold text-gold">
              Excellence in Every Engagement
            </h3>
            <p className="font-body text-sm leading-relaxed text-text-dim">
              At Saksham Consultancy Services, we believe that great consulting
              is not about generic advice — it is about understanding your vision
              and crafting solutions that deliver lasting value.
            </p>
          </div>
          <div className="absolute -bottom-4 -right-4 z-20 flex h-40 w-40 flex-col items-center justify-center border border-gold bg-dark3">
            <span className="font-display text-4xl font-light text-gold">500+</span>
            <span className="font-body text-[10px] uppercase tracking-[2px] text-text-dim">
              Happy Clients
            </span>
          </div>
          <div className="absolute -left-4 top-8 h-24 w-24 border border-border" />
          <div className="absolute bottom-16 right-12 h-16 w-16 border border-border" />
        </div>
      </div>
    </section>
  );
}
