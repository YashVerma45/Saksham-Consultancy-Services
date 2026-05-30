"use client";

import { motion } from "framer-motion";
import { SectionTag } from "./SectionTag";

interface PageHeroProps {
  tag: string;
  title: React.ReactNode;
  subtitle: string;
}

export function PageHero({ tag, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-black pb-16 pt-[160px]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 65% 50%, rgba(201,168,76,0.08) 0%, transparent 60%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 grid-overlay" />
      <div className="max-content relative z-10 px-6 md:px-[60px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionTag>{tag}</SectionTag>
          <h1 className="mb-6 font-display text-4xl font-light text-text md:text-6xl">
            {title}
          </h1>
          <div className="mb-6 h-px w-14 bg-gold" />
          <p className="max-w-xl font-body text-sm leading-relaxed text-text-dim">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
