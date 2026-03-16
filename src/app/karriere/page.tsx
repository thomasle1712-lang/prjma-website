"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Briefcase,
  GraduationCap,
  Heart,
  Mail,
  Phone,
  User,
} from "lucide-react";
import { karriere, contact } from "@/data/site-content";

export default function KarrierePage() {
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
              Karriere bei PRJMA
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Werden Sie Teil unseres Teams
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
            {karriere.intro}
          </motion.p>
        </div>
      </section>

      {/* Job Listing */}
      <section className="bg-[#F5F5F5] py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full bg-[#C8102E]/10 px-4 py-1.5 text-sm font-medium text-[#C8102E]">
              Offene Stelle
            </span>
            <h2 className="mt-4 font-[DM_Sans] text-2xl font-bold text-[#1A1A1A] md:text-3xl">
              {karriere.stelle.titel}
            </h2>
            <p className="mt-2 text-sm text-[#1A1A1A]/50">
              Startdatum: {karriere.stelle.startdatum}
            </p>
          </motion.div>

          {/* Aufgaben */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-12"
          >
            <div className="flex items-center gap-3">
              <Briefcase
                className="h-5 w-5 text-[#C8102E]"
                strokeWidth={1.8}
              />
              <h3 className="font-[DM_Sans] text-xl font-semibold text-[#1A1A1A]">
                Ihre Aufgaben
              </h3>
            </div>
            <ul className="mt-5 flex flex-col gap-3">
              {karriere.stelle.aufgaben.map((aufgabe) => (
                <li key={aufgabe} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]"
                    strokeWidth={1.8}
                  />
                  <span className="text-[#1A1A1A]/80">{aufgabe}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Anforderungen */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-12"
          >
            <div className="flex items-center gap-3">
              <GraduationCap
                className="h-5 w-5 text-[#C8102E]"
                strokeWidth={1.8}
              />
              <h3 className="font-[DM_Sans] text-xl font-semibold text-[#1A1A1A]">
                Ihr Profil
              </h3>
            </div>
            <ul className="mt-5 flex flex-col gap-3">
              {karriere.stelle.anforderungen.map((anf) => (
                <li key={anf} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]"
                    strokeWidth={1.8}
                  />
                  <span className="text-[#1A1A1A]/80">{anf}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12"
          >
            <div className="flex items-center gap-3">
              <Heart
                className="h-5 w-5 text-[#C8102E]"
                strokeWidth={1.8}
              />
              <h3 className="font-[DM_Sans] text-xl font-semibold text-[#1A1A1A]">
                Was wir bieten
              </h3>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {karriere.stelle.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 rounded-xl bg-white p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]"
                    strokeWidth={1.8}
                  />
                  <span className="text-sm text-[#1A1A1A]/80">{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Application CTA */}
      <section className="bg-[#C8102E] py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-[DM_Sans] text-3xl font-bold text-white md:text-4xl">
              Jetzt bewerben!
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-white/85">
              Senden Sie Ihre Bewerbungsunterlagen an uns. Wir freuen uns auf
              Sie!
            </p>

            <div className="mt-10 flex flex-col items-center gap-4">
              <div className="flex items-center gap-3 text-white/90">
                <User className="h-5 w-5" strokeWidth={1.8} />
                <span>
                  Ansprechpartnerin: {karriere.stelle.ansprechperson}
                </span>
              </div>
              <a
                href={`mailto:${karriere.stelle.bewerbungEmail}`}
                className="flex items-center gap-3 text-white/90 transition-colors hover:text-white"
              >
                <Mail className="h-5 w-5" strokeWidth={1.8} />
                <span>{karriere.stelle.bewerbungEmail}</span>
              </a>
              <a
                href={contact.phoneTel}
                className="flex items-center gap-3 text-white/90 transition-colors hover:text-white"
              >
                <Phone className="h-5 w-5" strokeWidth={1.8} />
                <span>{contact.phone}</span>
              </a>
            </div>

            <a
              href={`mailto:${karriere.stelle.bewerbungEmail}?subject=Bewerbung%20Bilanzbuchhalter`}
              className={cn(
                "mt-10 inline-flex h-12 items-center justify-center rounded-lg bg-white px-8",
                "font-[DM_Sans] text-sm font-semibold text-[#1A1A1A]",
                "transition-all duration-200 hover:bg-[#1A1A1A] hover:text-white hover:shadow-lg"
              )}
            >
              Bewerbung senden
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
