"use client";

import { motion } from "framer-motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { SectionTitle } from "@/components/ui/SectionTitle";

const ITEMS = [
  { num: "01", title: "Holistic Expertise", desc: "Eight integrated service domains — one trusted partner for all your business needs." },
  { num: "02", title: "Client-First Approach", desc: "Tailored strategies built around your goals, timeline, and budget." },
  { num: "03", title: "Proven Track Record", desc: "500+ successful engagements with measurable outcomes across industries." },
  { num: "04", title: "Transparent Pricing", desc: "Clear, upfront pricing with no hidden fees — ever." },
  { num: "05", title: "Pan-India Network", desc: "Headquartered in Lucknow with associates and resources nationwide." },
  { num: "06", title: "Dedicated Support", desc: "Responsive account managers and ongoing support after project delivery." },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-black">
      <div className="max-content">
        <div className="mb-12 text-center">
          <SectionTag>Why Us</SectionTag>
          <SectionTitle>
            Why Choose <strong className="font-semibold">Saksham</strong>
          </SectionTitle>
        </div>
        <div className="grid grid-cols-1 gap-px bg-gold sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card-hover-bottom bg-dark2 p-8"
            >
              <span className="mb-3 block font-display text-5xl font-light text-gold/20">
                {item.num}
              </span>
              <h3 className="mb-2 font-display text-lg font-semibold text-text">
                {item.title}
              </h3>
              <p className="font-body text-sm text-text-dim">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
