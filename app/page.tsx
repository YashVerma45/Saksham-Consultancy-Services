"use client";

import { motion } from "framer-motion";
import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { WhyUs } from "@/components/home/WhyUs";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { Blog } from "@/components/home/Blog";
import { CallbackPopup } from "@/components/home/CallbackPopup";

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <StatsBar />
      <ServicesGrid />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <Blog />
      <CallbackPopup autoShow />
    </motion.div>
  );
}
