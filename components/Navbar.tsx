"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";

const navLinks = [
  { label: "New Cars", href: "#new-cars" },
  { label: "Used Cars", href: "#used-cars" },
  { label: "Spare Parts", href: "#spare-parts" },
  { label: "About", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 80);
  });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled ? "bg-[rgba(9,9,9,0.95)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between gap-4"
        >
          <a
            href="#"
            className="font-[var(--font-heading)] text-3xl uppercase tracking-[0.14em] text-[var(--apex-white)]"
          >
            APEX MOTORS <span className="text-[var(--apex-cyan)]">.</span>
          </a>
        </motion.div>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative py-1 text-sm uppercase tracking-[0.14em] text-[var(--apex-white)] transition hover:text-[var(--apex-cyan)]"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-[var(--apex-cyan)] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex rounded-md p-2 text-[var(--apex-white)] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex min-h-screen flex-col items-center justify-center gap-8 bg-[rgba(9,9,9,0.97)] lg:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-[var(--font-heading)] text-4xl uppercase tracking-[0.12em] text-[var(--apex-white)] transition hover:text-[var(--apex-cyan)]"
              >
                {link.label}
              </a>
            ))}
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="absolute right-6 top-6 rounded-md p-2 text-[var(--apex-white)]"
            aria-label="Close navigation menu"
          >
            <X size={28} />
          </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
