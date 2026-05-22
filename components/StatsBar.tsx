"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

type Stat = {
  label: string;
  animateTo: number;
  decimals?: number;
  suffix?: string;
};

const stats: Stat[] = [
  { label: "Cars Sold", animateTo: 2400, suffix: "+" },
  { label: "Spare Parts", animateTo: 850, suffix: "+" },
  { label: "Years Experience", animateTo: 12 },
  { label: "Rating", animateTo: 4.9, decimals: 1, suffix: "★" },
];

function useCountUp(target: number, start: boolean, decimals = 0) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const duration = 1400;
    const steps = 40;
    const stepValue = target / steps;
    const interval = duration / steps;
    let currentStep = 0;

    const timer = window.setInterval(() => {
      currentStep += 1;
      const rawValue = Math.min(stepValue * currentStep, target);
      const nextValue = Number(rawValue.toFixed(decimals));
      setCount(nextValue);

      if (currentStep >= steps) {
        window.clearInterval(timer);
      }
    }, interval);

    return () => window.clearInterval(timer);
  }, [decimals, start, target]);

  return count;
}

function StatItem({ label, animateTo, decimals = 0, suffix = "" }: Stat) {
  const itemRef = useRef<HTMLDivElement>(null);
  const inView = useInView(itemRef, { once: true, amount: 0.15 });
  const count = useCountUp(animateTo, inView, decimals);

  return (
    <motion.div ref={itemRef} variants={fadeUp} className="text-center">
      <p className="font-[var(--font-heading)] text-[56px] leading-none text-[var(--apex-cyan)]">
        {count.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}
        {suffix}
      </p>
      <p className="mt-2 font-[var(--font-body)] text-[14px] uppercase tracking-[0.18em] text-[var(--apex-muted)]">
        {label}
      </p>
    </motion.div>
  );
}

export default function StatsBar() {
  return (
    <section
      className="border-y bg-[var(--apex-dark)]"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-8 md:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
