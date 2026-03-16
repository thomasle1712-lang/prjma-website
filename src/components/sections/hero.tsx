"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ParticleBackground } from "@/components/ui/particle-background";
import { ArrowRight, Calendar } from "lucide-react";

export function Hero() {
    return (
        <ParticleBackground className="min-h-screen">
            <section className="flex min-h-screen items-center justify-center px-6 pt-20">
                <motion.div
                    className="mx-auto max-w-4xl text-center"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.15, delayChildren: 0.3 },
                        },
                    }}
                >
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
                        <span className="inline-block rounded-full border border-[#C8102E]/30 bg-[#C8102E]/10 px-4 py-1.5 text-sm font-medium tracking-wide text-[#E8354F]">
                            Spezialisten für Rechnungswesen
                        </span>
                    </motion.div>

                    <motion.h1
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
                        className="mt-8 font-[DM_Sans] text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
                    >
                        Wir lassen Sie nicht
                        <br />
                        <span className="text-[#C8102E]">im Regen stehen!</span>
                    </motion.h1>

                    <motion.p
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
                        className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60 md:text-xl"
                    >
                        Während Sie sich um Ihr Geschäft kümmern, kümmern wir uns um
                        Ihre Finanzbuchhaltung, Lohnbuchhaltung, Controlling &
                        Digitalisierung.
                    </motion.p>

                    <motion.div
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
                        className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
                    >
                        <a
                            href="https://calendly.com/unternehmensberatung-i303"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#C8102E] px-8 text-sm font-semibold text-white shadow-lg shadow-[#C8102E]/25 transition-all duration-200 hover:bg-[#A00D24] hover:shadow-[#C8102E]/40 cursor-pointer"
                        >
                            <Calendar className="h-4 w-4" />
                            Beratungsgespräch buchen
                        </a>
                        <Link
                            href="/leistungen"
                            className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white/10 cursor-pointer"
                        >
                            Leistungen entdecken
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </motion.div>
                </motion.div>
            </section>
        </ParticleBackground>
    );
}
