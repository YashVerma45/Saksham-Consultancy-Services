"use client";

import { motion } from "framer-motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { SectionTitle } from "@/components/ui/SectionTitle";

const POSTS = [
  {
    emoji: "📈",
    category: "Business",
    date: "Mar 15, 2026",
    title: "5 Strategies for Scaling Your Startup in 2026",
    excerpt:
      "Discover proven frameworks for sustainable growth in India's competitive startup ecosystem.",
  },
  {
    emoji: "💼",
    category: "Career",
    date: "Mar 8, 2026",
    title: "ATS-Friendly Resumes: What Recruiters Look For",
    excerpt:
      "Learn how to optimise your resume for applicant tracking systems and stand out.",
  },
  {
    emoji: "🏦",
    category: "Finance",
    date: "Feb 28, 2026",
    title: "GST Compliance Checklist for New Businesses",
    excerpt:
      "A comprehensive guide to GST registration, filing, and compliance for Indian SMEs.",
  },
];

export function Blog() {
  return (
    <section className="section-padding bg-dark">
      <div className="max-content">
        <div className="mb-12 text-center">
          <SectionTag>Insights</SectionTag>
          <SectionTitle>
            Latest <strong className="font-semibold">News</strong>
          </SectionTitle>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {POSTS.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group border border-border bg-dark2 p-6 transition-colors hover:border-gold"
            >
              <div className="mb-4 flex h-32 items-center justify-center bg-dark3 text-5xl">
                {post.emoji}
              </div>
              <span className="mb-3 inline-block border border-gold px-2 py-0.5 font-body text-[9px] uppercase tracking-[2px] text-gold">
                {post.category}
              </span>
              <p className="mb-2 font-body text-xs text-text-dim">{post.date}</p>
              <h3 className="mb-3 font-display text-xl font-semibold text-text">
                {post.title}
              </h3>
              <p className="mb-4 font-body text-sm text-text-dim">{post.excerpt}</p>
              <span className="font-body text-xs uppercase tracking-[2px] text-gold">
                Read More →
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
