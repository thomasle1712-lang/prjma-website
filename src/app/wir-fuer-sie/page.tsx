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
  CheckCircle2,
} from "lucide-react";
import {
  branchen,
  wirFuerSieIntro,
  teamQualifikationen,
  siteConfig,
} from "@/data/site-content";

const branchenIcons: Record<string, React.ElementType> = {
  handwerk: Wrench,
  gastronomie: UtensilsCrossed,
  onlinehandel: ShoppingCart,
  freelancer: User,
  startups: Rocket,
  mittelstand: Building2,
};

export default function WirFuerSiePage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#1A1A1A] pb-16 pt-32 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="mx-auto mb-4 h-[2px] w-16 bg-[#C8102E]" />
            <h1 className="font-[DM_Sans] text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Wir für Sie
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Branchen, die wir betreuen
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center text-lg leading-relaxed text-[#1A1A1A]/80 md:text-xl"
          >
            {wirFuerSieIntro}
          </motion.p>
        </div>
      </section>

      {/* Branch Cards */}
      <section className="bg-[#F5F5F5] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {branchen.map((branche, index) => {
              const Icon = branchenIcons[branche.id] || Building2;
              return (
                <motion.div
                  key={branche.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className={cn(
                    "group rounded-2xl bg-white p-8 shadow-sm",
                    "transition-shadow duration-300 hover:shadow-lg"
                  )}
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F5F5F5] transition-colors duration-300 group-hover:bg-[#C8102E]/5">
                    <Icon
                      className="h-7 w-7 text-[#C8102E]"
                      strokeWidth={1.8}
                    />
                  </div>
                  <h3 className="font-[DM_Sans] text-xl font-semibold text-[#1A1A1A]">
                    {branche.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-[#1A1A1A]/70">
                    {branche.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Qualifications */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-[DM_Sans] text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Unsere Qualifikationen
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-16 bg-[#C8102E]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {teamQualifikationen.map((qual) => (
              <div
                key={qual}
                className="flex items-center gap-3 rounded-xl bg-[#F5F5F5] px-5 py-4"
              >
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#C8102E]"
                  strokeWidth={1.8}
                />
                <span className="text-[#1A1A1A]/80">{qual}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A1A1A] py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-[DM_Sans] text-3xl font-bold text-white md:text-4xl">
              Lassen Sie uns gemeinsam starten
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
              Wir beraten Sie gerne persönlich und erstellen ein individuelles
              Angebot für Ihre Branche.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={siteConfig.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex h-12 items-center justify-center rounded-lg bg-[#C8102E] px-8",
                  "text-sm font-semibold text-white shadow-lg shadow-[#C8102E]/25",
                  "transition-all duration-200 hover:bg-[#A00D24] hover:shadow-[#C8102E]/40"
                )}
              >
                Beratungsgespräch buchen
              </a>
              <Link
                href="/kontakt"
                className={cn(
                  "inline-flex h-12 items-center justify-center rounded-lg border border-white/20 bg-white/5 px-8",
                  "text-sm font-semibold text-white backdrop-blur-sm",
                  "transition-all duration-200 hover:border-white/40 hover:bg-white/10"
                )}
              >
                Kontakt aufnehmen
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
