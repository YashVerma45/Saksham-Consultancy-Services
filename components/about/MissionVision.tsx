"use client";

import { motion } from "framer-motion";

const CARDS = [
  {
    emoji: "🎯",
    title: "Our Mission",
    text: "To empower businesses and individuals across India with expert consultancy that drives sustainable growth, operational excellence, and lasting success.",
  },
  {
    emoji: "🔭",
    title: "Our Vision",
    text: "To be India's most trusted multi-domain consultancy — recognised for integrity, innovation, and transformative client outcomes in every engagement.",
  },
];

export function MissionVision() {
  return (
    <section className="section-padding bg-dark">
      <div className="max-content grid grid-cols-1 gap-px bg-gold md:grid-cols-2">
        {CARDS.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-dark2 p-12"
          >
            <span className="mb-6 block text-5xl">{card.emoji}</span>
            <h3 className="mb-4 font-display text-2xl italic text-gold">
              {card.title}
            </h3>
            <p className="font-body text-sm leading-relaxed text-text-dim">
              {card.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
