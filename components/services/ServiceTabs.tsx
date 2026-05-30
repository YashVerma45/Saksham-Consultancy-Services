"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { GoldButton } from "@/components/ui/GoldButton";

export function ServiceTabs() {
  const [active, setActive] = useState(0);
  const service = SERVICES[active];

  return (
    <section className="section-padding bg-black">
      <div className="max-content">
        <div className="mb-0 flex flex-wrap border border-border">
          {SERVICES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              className={`flex-1 min-w-[100px] border-r border-border px-3 py-4 font-body text-[10px] uppercase tracking-[1px] transition-colors last:border-r-0 md:text-[11px] ${
                active === i
                  ? "bg-gold font-bold text-black"
                  : "bg-dark2 text-text-dim hover:text-gold"
              }`}
            >
              {s.shortLabel}
            </button>
          ))}
        </div>

        <div className="border border-t-0 border-border bg-dark2 p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-12 lg:grid-cols-2"
            >
              <div>
                <h2 className="mb-4 font-display text-3xl font-semibold text-text">
                  {service.label}
                </h2>
                <p className="mb-6 font-body text-sm leading-relaxed text-text-dim">
                  {service.description}
                </p>
                <ul className="mb-8 space-y-3">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 font-body text-sm text-text-dim"
                    >
                      <span className="text-gold">◆</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <GoldButton href="/contact">Get Started</GoldButton>
              </div>
              <div className="flex flex-col items-center justify-center border border-border bg-dark3 p-12 text-center">
                <span className="mb-6 text-8xl">{service.icon}</span>
                <h3 className="mb-2 font-display text-2xl font-semibold text-gold">
                  {service.label}
                </h3>
                <p className="font-body text-sm italic text-text-dim">
                  {service.tagline}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
