"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useCallbackPopup } from "@/components/providers/CallbackProvider";

const PARTICLES = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 7) % 100}%`,
  top: `${(i * 23 + 11) % 100}%`,
  delay: `${(i % 10) * 0.5}s`,
  duration: `${4 + (i % 6)}s`,
}));

export function Hero() {
  const { openCallback } = useCallbackPopup();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #060606 0%, #0f0c00 50%, #080808 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 65% 50%, rgba(201,168,76,0.08) 0%, transparent 55%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 grid-overlay" />
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-content px-6 pt-24 text-center md:px-[60px]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mb-8 inline-block border border-border px-5 py-2 font-body text-[10px] uppercase tracking-[3px] text-gold"
          >
            ◆ Trusted Consultancy Across India ◆
          </motion.span>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mb-6 font-display text-5xl font-light leading-tight text-text md:text-7xl"
          >
            Your Vision,
            <br />
            <em className="font-display italic text-gold">Our Expertise</em>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mx-auto mb-10 max-w-[520px] font-body text-sm leading-relaxed text-text-dim"
          >
            From strategy to execution — Saksham Consultancy Services delivers
            premium business solutions across management, finance, technology, and
            beyond. Based in Lucknow, serving clients pan-India.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0 },
            }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/services"
              className="inline-block border border-gold bg-gold px-8 py-3 font-body text-[11px] font-medium uppercase tracking-[3px] text-black transition-colors hover:bg-gold-light"
            >
              Explore Services
            </Link>
            <button
              type="button"
              onClick={openCallback}
              className="inline-block border border-gold px-8 py-3 font-body text-[11px] font-medium uppercase tracking-[3px] text-gold transition-colors hover:bg-gold hover:text-black"
            >
              Get a Callback
            </button>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-body text-[10px] uppercase tracking-[3px] text-text-dim">
          Scroll
        </span>
        <div className="h-10 w-px bg-gold/40">
          <div className="h-full w-full origin-top bg-gold" style={{ animation: "scroll-line 2s ease-in-out infinite" }} />
        </div>
      </div>
    </section>
  );
}
