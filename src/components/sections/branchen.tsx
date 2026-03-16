"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  Wrench,
  UtensilsCrossed,
  ShoppingCart,
  User,
  Rocket,
  Building2,
  ArrowRight,
} from "lucide-react";

const industries = [
  { name: "Handwerk", icon: Wrench },
  { name: "Gastronomie", icon: UtensilsCrossed },
  { name: "Online-Handel", icon: ShoppingCart },
  { name: "Freelancer", icon: User },
  { name: "Start-ups", icon: Rocket },
  { name: "Mittelstand", icon: Building2 },
];

export default function Branchen() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="font-[DM_Sans] text-3xl font-bold text-[#1A1A1A] md:text-4xl">
            Wir f&uuml;r Sie
          </h2>
          <p className="mt-3 text-lg text-[#1A1A1A]/60">
            Branchen, die wir betreuen
          </p>
        </motion.div>

        {/* Industry Pills */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-5">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                whileHover={{ y: -4, scale: 1.03 }}
                className={cn(
                  "flex items-center gap-3 rounded-full border border-[#1A1A1A]/8 bg-[#F5F5F5] px-6 py-3.5",
                  "cursor-default transition-all duration-200",
                  "hover:border-[#C8102E]/20 hover:bg-[#C8102E]/5 hover:shadow-sm"
                )}
              >
                <Icon className="h-5 w-5 text-[#C8102E]" strokeWidth={1.8} />
                <span className="font-[DM_Sans] text-sm font-medium text-[#1A1A1A]">
                  {industry.name}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-14 text-center"
        >
          <Link
            href="/wir-fuer-sie"
            className={cn(
              "group inline-flex items-center gap-2 font-[DM_Sans] text-sm font-semibold uppercase tracking-wider text-[#C8102E]",
              "transition-colors duration-200 hover:text-[#A00D24]"
            )}
          >
            Mehr erfahren
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
