"use client";

import { motion } from "framer-motion";
import { BadgeCheck, CircleDollarSign, Headset, Truck } from "lucide-react";
import { fadeLeft, fadeRight, fadeUp } from "@/lib/animations";

const reasons = [
  {
    title: "Verified Quality",
    text: "Every car and part is inspected by certified specialists before reaching you.",
    icon: BadgeCheck,
    number: "01",
  },
  {
    title: "Flexible Financing",
    text: "Tailored payment plans with trusted partner banks for quick approvals.",
    icon: CircleDollarSign,
    number: "02",
  },
  {
    title: "Nationwide Delivery",
    text: "Secure and timely vehicle handover to all major cities across Sri Lanka.",
    icon: Truck,
    number: "03",
  },
  {
    title: "Expert Support",
    text: "Our in-house advisors guide you from model selection to after-sales care.",
    icon: Headset,
    number: "04",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-[var(--apex-dark)]">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="border-l-4 border-[var(--apex-cyan)] pl-4"
        >
          <h2 className="section-title !mb-0">WHY CHOOSE US</h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              variants={index % 2 === 0 ? fadeLeft : fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="relative overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[var(--apex-black)] p-6"
            >
              <span className="absolute right-4 top-0 font-[var(--font-heading)] text-8xl leading-none text-white/10">
                {reason.number}
              </span>
              <reason.icon className="relative z-10 text-[var(--apex-cyan)]" size={34} />
              <h3 className="mt-4 text-2xl uppercase tracking-[0.1em]">{reason.title}</h3>
              <p className="mt-3 font-[var(--font-body)] leading-7 text-[var(--apex-muted)]">
                {reason.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
