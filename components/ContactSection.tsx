"use client";

import { motion } from "framer-motion";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { fadeLeft, fadeRight } from "@/lib/animations";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[var(--apex-dark)]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <div className="section-container py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <h2 className="section-title">GET IN TOUCH</h2>
            <div className="space-y-5 font-[var(--font-body)] text-[var(--apex-muted)]">
              <p className="flex items-center gap-3">
                <MapPin size={18} className="text-[var(--apex-cyan)]" />
                178 Galle Road, Colombo 03, Sri Lanka
              </p>
              <p className="flex items-center gap-3">
                <Phone size={18} className="text-[var(--apex-cyan)]" />
                +94 77 555 0101
              </p>
              <p className="flex items-center gap-3">
                <Mail size={18} className="text-[var(--apex-cyan)]" />
                info@apexmotors.lk
              </p>
              <p className="flex items-center gap-3">
                <Clock3 size={18} className="text-[var(--apex-cyan)]" />
                Mon - Sat: 8:30 AM - 7:00 PM
              </p>
            </div>
          </motion.div>

          <motion.form
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-2xl border border-[var(--apex-border)] bg-[var(--apex-card)] p-6 md:p-8"
          >
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full rounded-lg border border-[var(--apex-border)] bg-[var(--apex-black)] px-4 py-3 font-[var(--font-body)] text-sm outline-none transition focus:border-[var(--apex-cyan)] focus:shadow-[0_0_0_2px_rgba(0,212,255,0.3)]"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-lg border border-[var(--apex-border)] bg-[var(--apex-black)] px-4 py-3 font-[var(--font-body)] text-sm outline-none transition focus:border-[var(--apex-cyan)] focus:shadow-[0_0_0_2px_rgba(0,212,255,0.3)]"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="w-full rounded-lg border border-[var(--apex-border)] bg-[var(--apex-black)] px-4 py-3 font-[var(--font-body)] text-sm outline-none transition focus:border-[var(--apex-cyan)] focus:shadow-[0_0_0_2px_rgba(0,212,255,0.3)]"
              />
              <textarea
                rows={5}
                placeholder="Message"
                className="w-full rounded-lg border border-[var(--apex-border)] bg-[var(--apex-black)] px-4 py-3 font-[var(--font-body)] text-sm outline-none transition focus:border-[var(--apex-cyan)] focus:shadow-[0_0_0_2px_rgba(0,212,255,0.3)]"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[var(--apex-cyan)] px-4 py-3 font-[var(--font-heading)] text-2xl uppercase tracking-[0.12em] text-[var(--apex-black)] transition duration-300 hover:scale-[1.02]"
              >
                SEND MESSAGE
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
