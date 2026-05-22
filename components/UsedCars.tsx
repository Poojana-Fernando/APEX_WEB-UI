"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, staggerContainer } from "@/lib/animations";

type Condition = "Excellent" | "Good" | "Fair";

const usedCars = [
  {
    title: "2022 BMW 5 Series",
    spec: "2.0L Turbo | Automatic",
    price: "LKR 22,600,000",
    mileage: "42,000 km",
    condition: "Excellent" as Condition,
    image: "/images/cars/bmw-5.png",
  },
  {
    title: "2021 Mercedes E-Class",
    spec: "2.0L Mild Hybrid | Automatic",
    price: "LKR 25,400,000",
    mileage: "51,000 km",
    condition: "Excellent" as Condition,
    image: "/images/cars/mercedes-e.png",
  },
  {
    title: "2020 Audi Q7",
    spec: "3.0L Quattro | Automatic",
    price: "LKR 29,800,000",
    mileage: "63,000 km",
    condition: "Good" as Condition,
    image: "/images/cars/audi-q7.png",
  },
  {
    title: "2019 Porsche Cayenne",
    spec: "3.0L V6 | Tiptronic",
    price: "LKR 33,200,000",
    mileage: "68,000 km",
    condition: "Good" as Condition,
    image: "/images/cars/porsche-cayenne.png",
  },
  {
    title: "2021 Toyota Land Cruiser",
    spec: "3.3L Diesel | Automatic",
    price: "LKR 38,500,000",
    mileage: "47,000 km",
    condition: "Excellent" as Condition,
    image: "/images/cars/toyota-land-cruiser.png",
  },
  {
    title: "2020 Range Rover Sport",
    spec: "3.0L HSE | Automatic",
    price: "LKR 31,900,000",
    mileage: "74,000 km",
    condition: "Fair" as Condition,
    image: "/images/cars/range-rover.png",
  },
];

const conditionStyles: Record<Condition, string> = {
  Excellent: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40",
  Good: "bg-amber-500/20 text-amber-300 border-amber-400/40",
  Fair: "bg-gray-500/20 text-gray-300 border-gray-400/40",
};

export default function UsedCars() {
  return (
    <section id="used-cars" className="bg-[var(--apex-dark)]">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="border-l-4 border-[var(--apex-cyan)] pl-4"
        >
          <h2 className="section-title !mb-0">CERTIFIED USED CARS</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {usedCars.map((car, index) => (
            <motion.article
              key={car.title}
              variants={fadeUp}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,212,255,0.15)" }}
              className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[var(--apex-card)] p-5 transition duration-300"
            >
              <div className="relative h-48 overflow-hidden rounded-lg bg-[var(--apex-black)]">
                <Image
                  src={car.image}
                  alt={car.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span
                  className={`absolute right-3 top-3 rounded-md border px-2 py-1 text-xs font-semibold ${conditionStyles[car.condition]}`}
                >
                  {car.condition}
                </span>
              </div>
              <h3 className="mt-5 text-2xl uppercase tracking-[0.1em]">{car.title}</h3>
              <p className="mt-2 font-[var(--font-body)] text-sm text-[var(--apex-muted)]">
                {car.spec}
              </p>
              <p className="mt-4 text-2xl text-[var(--apex-cyan)]">{car.price}</p>
              <p className="mt-2 font-[var(--font-body)] text-sm text-[var(--apex-muted)]">
                {car.mileage}
              </p>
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
