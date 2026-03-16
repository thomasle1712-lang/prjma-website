"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Finanzbuchhaltung",
    icon: "/images/icons/accounts-folders_rot.svg",
    description:
      "Sie bekommen schon Bauchschmerzen bei dem bloßen Gedanken daran? Unsere Buchhaltungsroutiniers machen das nicht nur sehr gut und versiert, sondern auch noch richtig gerne!",
    featured: true,
  },
  {
    title: "Lohnbuchhaltung",
    icon: "/images/icons/gehaltsabrechnung_rot.svg",
    description:
      "Viel Hintergrundwissen in Steuerrecht, Arbeitsrecht, Sozialversicherungen und Reisekostenabrechnung.",
    featured: false,
  },
  {
    title: "Controlling",
    icon: "/images/icons/calculator_rot.svg",
    description:
      "Erfassung, Auswertung, Analyse und Aggregation von Positionen, Budget-Planung und Reports.",
    featured: false,
  },
  {
    title: "Digitalisierung",
    icon: "/images/icons/digitalisierung_rot.svg",
    description:
      "Den Prozess der Digitalisierung im eigenen Unternehmen zu wagen, begleiten wir professionell und kompetent.",
    featured: true,
  },
];

export default function ServicesOverview() {
  return (
    <section className={cn("bg-[#F5F5F5] py-20 md:py-28")}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold text-[#1A1A1A] md:text-4xl">
            Unsere Leistungen
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-16 bg-[#C8102E]" />
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#1A1A1A]/60">
            Kompetenz in allen Bereichen des Rechnungswesens
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className={cn(
                "group cursor-pointer rounded-2xl border border-gray-100 bg-white p-8",
                "transition-all duration-300",
                "hover:-translate-y-1 hover:border-l-4 hover:border-l-[#C8102E] hover:shadow-lg",
                service.featured && "lg:col-span-2"
              )}
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#C8102E]/5 p-3">
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={48}
                  height={48}
                  className="h-8 w-8"
                />
              </div>
              <h3 className="text-xl font-semibold text-[#1A1A1A]">
                {service.title}
              </h3>
              <p className="mt-3 leading-relaxed text-[#1A1A1A]/70">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-14 text-center"
        >
          <Link
            href="/leistungen"
            className={cn(
              "inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#C8102E]",
              "transition-colors duration-200 hover:text-[#A00D24]"
            )}
          >
            Alle Leistungen im Detail →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
