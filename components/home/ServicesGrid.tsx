"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { SectionTag } from "@/components/ui/SectionTag";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { OutlineButton } from "@/components/ui/OutlineButton";

export function ServicesGrid() {
  return (
    <section className="section-padding bg-black">
      <div className="max-content">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionTag>What We Offer</SectionTag>
            <SectionTitle>
              Our <strong className="font-semibold">Services</strong>
            </SectionTitle>
          </div>
          <OutlineButton href="/services">View All Services</OutlineButton>
        </div>

        <div className="grid grid-cols-1 gap-px bg-gold sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card-hover-top group bg-dark2 p-8 transition-colors hover:bg-dark3"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center border border-border text-xl">
                {service.icon}
              </div>
              <h3 className="mb-3 font-display text-xl font-semibold text-text">
                {service.label}
              </h3>
              <p className="mb-4 font-body text-sm leading-relaxed text-text-dim">
                {service.description}
              </p>
              <span className="font-body text-xs uppercase tracking-[2px] text-gold opacity-0 transition-opacity group-hover:opacity-100">
                Learn More →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
