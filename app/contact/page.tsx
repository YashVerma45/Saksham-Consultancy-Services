"use client";

import { motion } from "framer-motion";
import { Instagram, Linkedin, Facebook, Twitter } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTag } from "@/components/ui/SectionTag";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ContactForm } from "@/components/contact/ContactForm";
import { CONTACT } from "@/lib/constants";

const SOCIAL = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

export default function ContactPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <PageHero
        tag="Get In Touch"
        title="Let's Connect"
        subtitle="Whether you have a question, need a consultation, or want to explore our services — we are here to help."
      />
      <section className="section-padding bg-black">
        <div className="max-content grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <SectionTag>Reach Us</SectionTag>
            <SectionTitle className="mb-8">
              Contact <strong className="font-semibold">Details</strong>
            </SectionTitle>
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-border text-xl">
                📞
              </div>
              <div>
                <p className="font-body text-[10px] uppercase tracking-[2px] text-text-dim">Phone</p>
                <p className="font-body text-sm text-text">{CONTACT.phone}</p>
              </div>
            </div>
            <div className="mb-8 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-border text-xl">
                ✉️
              </div>
              <div>
                <p className="font-body text-[10px] uppercase tracking-[2px] text-text-dim">Email</p>
                <p className="font-body text-sm text-text">{CONTACT.email}</p>
              </div>
            </div>
            <div className="flex gap-3">
              {SOCIAL.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-border text-text-dim transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </motion.div>
  );
}
