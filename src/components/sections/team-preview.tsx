"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

const stats = [
  { value: "13", label: "Mitarbeiter" },
  { value: "2", label: "Gesch\u00e4ftsf\u00fchrer" },
  { value: "6+", label: "Qualifikationen" },
];

export default function TeamPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:py-36"
    >
      {/* Background Image with Parallax */}
      <motion.div className="absolute inset-0" style={{ y: backgroundY }}>
        <Image
          src="/images/backgrounds/PRJMA_Team_Bild.jpeg"
          alt="PRJMA Team"
          fill
          className="object-cover"
          sizes="100vw"
          priority={false}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#1A1A1A]/75" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-[DM_Sans] text-3xl font-bold text-white md:text-5xl"
          >
            Wer wir sind
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-5 max-w-lg text-lg leading-relaxed text-white/80"
          >
            Ein Team aus 13 Spezialisten f&uuml;r Ihr Rechnungswesen
          </motion.p>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-8 md:gap-16"
          >
            {stats.map((stat, index) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="font-[DM_Sans] text-4xl font-bold text-[#C8102E] md:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-2 text-sm tracking-wide text-white/70">
                  {stat.label}
                </span>
                {index < stats.length - 1 && (
                  <div className="absolute hidden" aria-hidden="true" />
                )}
              </div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-12"
          >
            <Link
              href="/wer-wir-sind"
              className={cn(
                "inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5",
                "font-[DM_Sans] text-sm font-semibold text-[#1A1A1A]",
                "transition-all duration-200 hover:bg-[#C8102E] hover:text-white hover:shadow-lg"
              )}
            >
              Team kennenlernen
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
