"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, staggerContainer } from "@/lib/animations";

const newCars = [
  { name: "BMW M3 Competition", year: "2024", engine: "3.0L Twin-Turbo", price: "LKR 28,500,000", image: "/images/cars/bmw-m3.png" },
  { name: "Mercedes C-Class", year: "2024", engine: "2.0L Turbo", price: "LKR 24,900,000", image: "/images/cars/mercedes-c.png" },
  { name: "Audi A4", year: "2024", engine: "2.0L TFSI", price: "LKR 22,800,000", image: "/images/cars/audi-a4.png" },
  { name: "Toyota Supra", year: "2024", engine: "3.0L Turbo", price: "LKR 27,200,000", image: "/images/cars/toyota-supra.png" },
  { name: "Porsche 911", year: "2024", engine: "3.0L Flat-Six", price: "LKR 68,000,000", image: "/images/cars/porsche-911.png" },
  { name: "Lamborghini Urus", year: "2024", engine: "4.0L V8 Twin-Turbo", price: "LKR 145,000,000", image: "/images/cars/lamborghini-urus.png" },
];

export default function NewCars() {
  return (
    <section id="new-cars" className="bg-[var(--apex-black)]">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="border-l-4 border-[var(--apex-cyan)] pl-4"
        >
          <h2 className="section-title !mb-0">NEW ARRIVALS</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {newCars.map((car, index) => (
            <motion.article
              key={car.name}
              variants={fadeUp}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,212,255,0.15)" }}
              className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[var(--apex-card)] p-5 transition duration-300"
            >
              <div className="relative h-48 overflow-hidden rounded-lg bg-[var(--apex-black)]">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute left-3 top-3 rounded-md bg-[var(--apex-cyan)] px-2 py-1 text-xs font-semibold text-[var(--apex-black)]">
                  2024
                </span>
              </div>
              <h3 className="mt-5 text-2xl uppercase tracking-[0.08em]">{car.name}</h3>
              <p className="mt-2 font-[var(--font-body)] text-sm text-[var(--apex-muted)]">
                {car.year} | {car.engine}
              </p>
              <p className="mt-4 text-2xl text-[var(--apex-cyan)]">{car.price}</p>
              <button
                type="button"
                className="mt-5 w-full rounded-lg border border-[var(--apex-cyan)] px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--apex-white)] transition duration-300 hover:bg-[var(--apex-cyan)] hover:text-[var(--apex-black)]"
              >
                View Details
              </button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
