import type { Metadata } from "next";
import { Bebas_Neue, Rajdhani } from "next/font/google";
import ParticleBackground from "@/components/ParticleBackground";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

const rajdhani = Rajdhani({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "APEX MOTORS | Premium Car Dealership in Sri Lanka",
  description:
    "APEX MOTORS offers brand-new cars, second-hand vehicles, and genuine spare parts with trusted service across Sri Lanka.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${rajdhani.variable}`}>
      <body className="min-h-full bg-[var(--apex-black)] text-[var(--apex-white)] antialiased">
        <ParticleBackground />
        {children}
      </body>
    </html>
  );
}
