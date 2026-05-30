"use client";

import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceTabs } from "@/components/services/ServiceTabs";

export default function ServicesPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <PageHero
        tag="What We Do"
        title="Our Services"
        subtitle="Eight integrated service domains designed to address every facet of your business journey — from inception to expansion."
      />
      <ServiceTabs />
    </motion.div>
  );
}
