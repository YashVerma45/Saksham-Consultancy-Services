"use client";

import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { StorySection } from "@/components/about/StorySection";
import { MissionVision } from "@/components/about/MissionVision";
import { WhyChooseUs } from "@/components/about/WhyChooseUs";

export default function AboutPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <PageHero
        tag="Who We Are"
        title={
          <>
            About <em className="text-gold">Saksham</em> Consultancy
          </>
        }
        subtitle="A Lucknow-based consultancy firm delivering premium business solutions across India — built on trust, expertise, and a relentless commitment to client success."
      />
      <StorySection />
      <MissionVision />
      <WhyChooseUs />
    </motion.div>
  );
}
