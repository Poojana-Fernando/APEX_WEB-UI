"use client";

import { motion } from "framer-motion";
import { MessageSquareQuote, Star } from "lucide-react";
import { fadeUp, scaleUp, staggerContainer } from "@/lib/animations";

const testimonials = [
  {
    name: "Kasun Fernando",
    role: "Business Owner",
    note: "APEX MOTORS handled every detail of my purchase professionally. The quality and service were exceptional.",
  },
  {
    name: "Dinithi Perera",
    role: "Architect",
    note: "I found a pristine pre-owned SUV with full inspection records. The process was transparent from start to finish.",
  },
  {
    name: "Shanilka Jayasinghe",
    role: "Motorsport Enthusiast",
    note: "From spare parts to support, everything is genuine and timely. Easily one of the best dealerships in Sri Lanka.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[var(--apex-black)]">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="border-l-4 border-[var(--apex-cyan)] pl-4"
        >
          <h2 className="section-title !mb-0">TESTIMONIALS</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {testimonials.map((item, index) => (
            <motion.blockquote
              key={item.name}
              variants={scaleUp}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
              className="rounded-xl border border-[rgba(255,255,255,0.08)] border-l-2 border-l-[var(--apex-cyan)] bg-[var(--apex-card)] p-6"
            >
              <MessageSquareQuote className="text-[var(--apex-cyan)]" size={22} />
              <div className="mt-4 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={`${item.name}-${i}`}
                    size={16}
                    className="fill-[var(--apex-cyan)] text-[var(--apex-cyan)]"
                  />
                ))}
              </div>
              <p className="mt-4 font-[var(--font-body)] leading-7 text-[var(--apex-muted)]">
                &ldquo;{item.note}&rdquo;
              </p>
              <footer className="mt-5 border-t border-[var(--apex-border)] pt-4">
                <p className="text-sm uppercase tracking-[0.14em] text-[var(--apex-cyan)]">
                  {item.name}
                </p>
                <p className="mt-1 font-[var(--font-body)] text-sm text-[var(--apex-muted)]">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
