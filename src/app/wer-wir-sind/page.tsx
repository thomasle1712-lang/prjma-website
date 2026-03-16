"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  geschaeftsfuehrung,
  teamMembers,
  maskottchen,
} from "@/data/site-content";

export default function WerWirSindPage() {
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
              Wer wir sind
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Lernen Sie unser Team kennen
            </p>
          </motion.div>
        </div>
      </section>

      {/* Geschäftsführung */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <h2 className="font-[DM_Sans] text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Geschäftsführung
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-16 bg-[#C8102E]" />
          </motion.div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {geschaeftsfuehrung.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group overflow-hidden rounded-2xl bg-[#F5F5F5]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="font-[DM_Sans] text-2xl font-bold text-[#1A1A1A]">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-medium text-[#C8102E]">
                    {member.position}
                  </p>
                  {member.schwerpunkte && (
                    <p className="mt-3 text-sm leading-relaxed text-[#1A1A1A]/60">
                      Schwerpunkte: {member.schwerpunkte}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="bg-[#F5F5F5] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <h2 className="font-[DM_Sans] text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Unser Team
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-16 bg-[#C8102E]" />
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay: (index % 4) * 0.08,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-[DM_Sans] text-base font-semibold text-[#1A1A1A]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#C8102E]">
                    {member.position}
                  </p>
                  {member.qualifikation && (
                    <p className="mt-1.5 text-xs text-[#1A1A1A]/50">
                      {member.qualifikation}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mascots */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative h-72 w-full max-w-md overflow-hidden rounded-3xl md:h-96">
              <Image
                src={maskottchen.photo}
                alt={maskottchen.names}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 448px"
              />
            </div>
            <h3 className="mt-8 font-[DM_Sans] text-2xl font-bold text-[#1A1A1A] md:text-3xl">
              {maskottchen.names}
            </h3>
            <p className="mt-2 text-lg text-[#C8102E]">{maskottchen.rolle}</p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
