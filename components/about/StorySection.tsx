"use client";

import { motion } from "framer-motion";
import { GoldButton } from "@/components/ui/GoldButton";
import { SectionTag } from "@/components/ui/SectionTag";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function StorySection() {
  return (
    <section className="section-padding bg-black">
      <div className="max-content grid grid-cols-1 gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <SectionTag>Our Story</SectionTag>
          <SectionTitle className="mb-6">
            Built on <strong className="font-semibold">Trust</strong>
          </SectionTitle>
          <p className="mb-4 font-body text-sm leading-relaxed text-text-dim">
            Founded in Lucknow, Saksham Consultancy Services began with a simple
            mission: to make premium business consulting accessible to enterprises
            and entrepreneurs across India.
          </p>
          <p className="mb-4 font-body text-sm leading-relaxed text-text-dim">
            Over the years, we have grown from a local advisory firm into a
            pan-India consultancy serving 500+ clients across 15+ cities — spanning
            management, finance, technology, HR, and more.
          </p>
          <p className="mb-8 font-body text-sm leading-relaxed text-text-dim">
            Today, our team of seasoned consultants continues to deliver tailored
            solutions that drive measurable growth and lasting partnerships.
          </p>
          <GoldButton href="/contact">Work With Us</GoldButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative min-h-[420px]"
        >
          <div className="relative h-full min-h-[420px] border border-border bg-dark2 p-10">
            <h3 className="mb-4 font-display text-2xl font-semibold text-gold">
              A Legacy of Excellence
            </h3>
            <p className="font-body text-sm leading-relaxed text-text-dim">
              Every client engagement is an opportunity to deliver transformative
              value — and we take that responsibility seriously.
            </p>
            <div className="absolute -bottom-6 -right-6 flex h-40 w-40 flex-col items-center justify-center border border-gold bg-dark3">
              <span className="font-display text-4xl font-light text-gold">500+</span>
              <span className="font-body text-[10px] uppercase tracking-[2px] text-text-dim">
                Happy Clients
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
