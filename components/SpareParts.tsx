"use client";

import { motion } from "framer-motion";
import { Disc, Gauge, Settings, Shield, Wrench, Zap } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const parts = [
  {
    title: "Brake Pads",
    note: "Compatible with BMW/Mercedes sport trims",
    price: "LKR 48,000",
    icon: Wrench,
  },
  {
    title: "Engine Filter",
    note: "OEM grade for turbocharged engines",
    price: "LKR 19,500",
    icon: Settings,
  },
  {
    title: "LED Headlight Kit",
    note: "Universal fit for premium sedans and SUVs",
    price: "LKR 72,000",
    icon: Zap,
  },
  {
    title: "Alloy Wheels",
    note: "19-inch lightweight performance rims",
    price: "LKR 215,000",
    icon: Disc,
  },
  {
    title: "Sport Exhaust",
    note: "Compatible with Audi/BMW performance line",
    price: "LKR 168,000",
    icon: Shield,
  },
  {
    title: "Turbo Kit",
    note: "Stage 1 power boost for selected models",
    price: "LKR 320,000",
    icon: Gauge,
  },
];

export default function SpareParts() {
  return (
    <section id="spare-parts" className="bg-[var(--apex-black)]">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="border-l-4 border-[var(--apex-cyan)] pl-4"
        >
          <h2 className="section-title !mb-0">SPARE PARTS</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {parts.map((part, index) => (
            <motion.article
              key={part.title}
              variants={fadeUp}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
              className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[var(--apex-card)] p-6"
            >
              <div className="mb-5 inline-flex rounded-lg bg-[rgba(0,212,255,0.12)] p-3 text-[var(--apex-cyan)]">
                <part.icon size={20} />
              </div>
              <h3 className="text-2xl uppercase tracking-[0.1em]">{part.title}</h3>
              <p className="mt-3 font-[var(--font-body)] leading-7 text-[var(--apex-muted)]">{part.note}</p>
              <p className="mt-4 text-xl text-[var(--apex-cyan)]">{part.price}</p>
              <button
                type="button"
                className="mt-5 w-full rounded-lg border border-[var(--apex-border)] px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--apex-white)] transition duration-300 hover:border-[var(--apex-orange)] hover:bg-[var(--apex-orange)] hover:text-[var(--apex-white)]"
              >
                Add to Cart
              </button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
