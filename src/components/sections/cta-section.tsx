"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Phone, Mail } from "lucide-react";
import { siteConfig, contact, homepage } from "@/data/site-content";

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#C8102E] py-20 md:py-28">
      {/* Geometric Decoration */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-20 -top-20 h-80 w-80 rotate-12 bg-white/[0.04]" />
        <div className="absolute -bottom-24 -left-16 h-72 w-96 -rotate-6 bg-white/[0.03]" />
        <div className="absolute right-1/4 top-12 h-16 w-16 rotate-45 border border-white/10" />
        <div className="absolute bottom-16 left-1/3 h-10 w-10 rotate-45 bg-white/[0.05]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-[DM_Sans] text-3xl font-bold text-white md:text-4xl lg:text-5xl"
          >
            Bereit für professionelle Unterstützung?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85"
          >
            {homepage.kontaktTeaser}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href={siteConfig.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center justify-center rounded-lg bg-white px-8 py-3.5",
                "font-[DM_Sans] text-sm font-semibold text-[#1A1A1A]",
                "transition-all duration-200 hover:bg-[#1A1A1A] hover:text-white hover:shadow-lg"
              )}
            >
              Termin buchen
            </a>
            <Link
              href="/kontakt"
              className={cn(
                "inline-flex items-center justify-center rounded-lg border-2 border-white px-8 py-3.5",
                "font-[DM_Sans] text-sm font-semibold text-white",
                "transition-all duration-200 hover:bg-white hover:text-[#C8102E]"
              )}
            >
              Kontakt aufnehmen
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:gap-8"
          >
            <a
              href={contact.phoneTel}
              className="group flex items-center gap-2.5 text-white/80 transition-colors duration-200 hover:text-white"
            >
              <Phone className="h-4 w-4" strokeWidth={1.8} />
              <span className="text-sm">{contact.phone}</span>
            </a>
            <span className="hidden h-4 w-px bg-white/30 sm:block" />
            <a
              href={`mailto:${contact.email}`}
              className="group flex items-center gap-2.5 text-white/80 transition-colors duration-200 hover:text-white"
            >
              <Mail className="h-4 w-4" strokeWidth={1.8} />
              <span className="text-sm">{contact.email}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
