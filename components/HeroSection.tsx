"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";

export default function HeroSection() {
  const { scrollY } = useScroll();
  const [hideScrollCue, setHideScrollCue] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setHideScrollCue(value > 100);
  });

  return (
    <section className="relative h-screen overflow-hidden">
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        src="/videos/bmw-bg.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        loop
      />
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.75) 100%)",
        }}
      />

      <div className="relative z-20 flex h-full items-center justify-center px-6 text-center">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0, y: 28 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, staggerChildren: 0.15 },
            },
          }}
          className="mx-auto flex max-w-4xl flex-col items-center"
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
            className="text-[13px] uppercase tracking-[0.35em] text-[var(--apex-cyan)]"
          >
            SRI LANKA&apos;S PREMIER DEALERSHIP
          </motion.p>
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
            className="mt-4 font-[var(--font-heading)] uppercase leading-none text-[var(--apex-white)]"
            style={{ fontSize: "clamp(64px, 12vw, 160px)" }}
          >
            APEX MOTORS
          </motion.h1>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
            className="mt-4 font-[var(--font-body)] text-[20px] text-[var(--apex-muted)]"
          >
            Power. Precision. Performance.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#new-cars"
              className="inline-flex items-center justify-center rounded-full bg-[var(--apex-cyan)] px-8 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--apex-black)] transition duration-300 hover:scale-[1.04]"
            >
              Browse Inventory
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[var(--apex-cyan)] bg-transparent px-8 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--apex-white)] transition duration-300 hover:bg-[var(--apex-cyan)] hover:text-[var(--apex-black)]"
            >
              Get a Quote
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0], opacity: hideScrollCue ? 0 : 1 }}
        transition={{ y: { duration: 1.2, repeat: Infinity }, opacity: { duration: 0.2 } }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-[var(--apex-white)]"
      >
        <ChevronDown size={30} />
      </motion.div>
    </section>
  );
}
