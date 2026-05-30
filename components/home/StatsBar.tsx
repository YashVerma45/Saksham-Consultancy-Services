"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const STATS = [
  { value: 500, suffix: "+", label: "Clients Served" },
  { value: 15, suffix: "+", label: "Cities Covered" },
  { value: 8, suffix: "", label: "Service Domains" },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 2000 });
  const rounded = useTransform(spring, (v) => Math.round(v));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          motionVal.set(value);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [motionVal, value]);

  useEffect(() => {
    const unsub = rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${v}${suffix}`;
    });
    return unsub;
  }, [rounded, suffix]);

  return (
    <span ref={ref} className="font-display text-4xl text-gold">
      0{suffix}
    </span>
  );
}

export function StatsBar() {
  return (
    <section className="border-y border-border bg-dark2">
      <div className="mx-auto grid max-w-content grid-cols-1 md:grid-cols-3">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center justify-center px-6 py-10 ${
              i > 0 ? "md:border-l md:border-border" : ""
            }`}
          >
            <AnimatedNumber value={stat.value} suffix={stat.suffix} />
            <span className="mt-2 font-body text-[10px] uppercase tracking-[2px] text-text-dim">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
