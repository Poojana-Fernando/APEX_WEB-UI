"use client";

import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.08)] bg-[var(--apex-black)]">
      <div className="section-container !pb-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-8 pb-10 md:grid-cols-2 xl:grid-cols-4"
        >
          <motion.div variants={fadeUp}>
            <p className="font-[var(--font-heading)] text-4xl uppercase tracking-[0.1em]">
              APEX MOTORS
            </p>
            <p className="mt-3 font-[var(--font-body)] text-sm text-[var(--apex-muted)]">
              Premium automotive solutions for Sri Lanka&apos;s new, used, and parts market.
            </p>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h4 className="text-xl uppercase tracking-[0.12em] text-[var(--apex-cyan)]">Quick Links</h4>
            <div className="mt-4 space-y-2 font-[var(--font-body)] text-sm text-[var(--apex-muted)]">
              <a href="#new-cars" className="block transition hover:text-[var(--apex-cyan)]">
                New Cars
              </a>
              <a href="#used-cars" className="block transition hover:text-[var(--apex-cyan)]">
                Used Cars
              </a>
              <a href="#spare-parts" className="block transition hover:text-[var(--apex-cyan)]">
                Spare Parts
              </a>
              <a href="#contact" className="block transition hover:text-[var(--apex-cyan)]">
                Contact
              </a>
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h4 className="text-xl uppercase tracking-[0.12em] text-[var(--apex-cyan)]">Inventory</h4>
            <div className="mt-4 space-y-2 font-[var(--font-body)] text-sm text-[var(--apex-muted)]">
              <p>BMW, Mercedes, Audi</p>
              <p>Toyota Performance Line</p>
              <p>Luxury SUV Collection</p>
              <p>Authentic OEM Spare Parts</p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h4 className="text-xl uppercase tracking-[0.12em] text-[var(--apex-cyan)]">Contact Info</h4>
            <div className="mt-4 space-y-2 font-[var(--font-body)] text-sm text-[var(--apex-muted)]">
              <p>178 Galle Road, Colombo 03</p>
              <p>+94 77 555 0101</p>
              <p>info@apexmotors.lk</p>
              <p>Mon - Sat: 8:30 AM - 7:00 PM</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col items-center justify-between gap-5 border-t border-[rgba(255,255,255,0.08)] pt-6 text-center md:flex-row md:text-left"
        >
          <p className="font-[var(--font-body)] text-sm uppercase tracking-[0.12em] text-[var(--apex-muted)]">
            © {new Date().getFullYear()} APEX MOTORS. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[var(--apex-muted)]">
            <a
              href="#"
              className="transition duration-300 hover:scale-110 hover:text-[var(--apex-cyan)]"
              aria-label="Twitter"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="transition duration-300 hover:scale-110 hover:text-[var(--apex-cyan)]"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="transition duration-300 hover:scale-110 hover:text-[var(--apex-cyan)]"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="transition duration-300 hover:scale-110 hover:text-[var(--apex-cyan)]"
              aria-label="YouTube"
            >
              <Youtube size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
