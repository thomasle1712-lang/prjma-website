"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { leistungen, siteConfig, contact } from "@/data/site-content";

const detailedDescriptions: Record<string, string> = {
  buchhaltung:
    "Sie bekommen schon Bauchschmerzen bei dem bloßen Gedanken daran? Unsere Buchhaltungsroutiniers machen das nicht nur sehr gut und versiert, sondern auch noch richtig gerne! Wir übernehmen Ihre laufende Finanzbuchhaltung, erstellen betriebswirtschaftliche Auswertungen und sorgen dafür, dass Ihre Zahlen immer stimmen. Von der Belegerfassung über die Kontierung bis hin zur Umsatzsteuervoranmeldung – bei uns sind Sie in besten Händen.",
  lohnbuchhaltung:
    "Lohnbuchhaltung erfordert viel Hintergrundwissen in den Bereichen Steuerrecht, Arbeitsrecht, Sozialversicherungen und Reisekostenabrechnung. Unsere zertifizierten Fachkräfte kümmern sich um die komplette Lohn- und Gehaltsabrechnung Ihrer Mitarbeiter, melden Sozialversicherungsbeiträge an und stehen Ihnen bei allen lohnsteuerlichen Fragen zur Seite. So können Sie sich voll auf Ihr Kerngeschäft konzentrieren.",
  controlling:
    "Erfassung, Auswertung, Analyse und Aggregation von Positionen, Budget-Planung und Reports. Wir liefern Ihnen die Zahlen, die Sie für fundierte Entscheidungen brauchen. Von der Kostenstellenrechnung über Soll-Ist-Vergleiche bis hin zu individuellen Management-Reports – unser Controlling gibt Ihnen jederzeit den vollen Überblick über Ihre Unternehmensentwicklung.",
  digitalisierung:
    "Den Prozess der Digitalisierung im eigenen Unternehmen zu wagen, ist allerdings oftmals eine Hürde. Wir begleiten Sie auf dem Weg in die digitale Zukunft: von der Einführung digitaler Belegerfassung über DATEV Unternehmen Online bis hin zur vollständigen Prozessautomatisierung. Dabei gehen wir individuell auf Ihre Bedürfnisse ein und sorgen für einen reibungslosen Übergang.",
};

export default function LeistungenPage() {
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
              Unsere Leistungen
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Wir lassen Sie nicht im Regen stehen!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Sections */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-24 md:gap-32">
            {leistungen.map((service, index) => {
              const isReversed = index % 2 === 1;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={cn(
                    "flex flex-col items-center gap-10 md:gap-16",
                    isReversed ? "md:flex-row-reverse" : "md:flex-row"
                  )}
                >
                  {/* Icon Side */}
                  <div className="flex w-full items-center justify-center md:w-2/5">
                    <div className="flex h-40 w-40 items-center justify-center rounded-3xl bg-[#F5F5F5] md:h-52 md:w-52">
                      <Image
                        src={service.iconRot}
                        alt={service.title}
                        width={80}
                        height={80}
                        className="h-20 w-20 md:h-24 md:w-24"
                      />
                    </div>
                  </div>

                  {/* Text Side */}
                  <div className="w-full md:w-3/5">
                    <div className="mb-3 h-[2px] w-12 bg-[#C8102E]" />
                    <h2 className="font-[DM_Sans] text-2xl font-bold text-[#1A1A1A] md:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-[#1A1A1A]/70">
                      {detailedDescriptions[service.id] || service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F5F5F5] py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-[DM_Sans] text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Interesse geweckt?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[#1A1A1A]/70">
              Nach einem persönlichen Beratungsgespräch lassen wir Ihnen gerne
              ein individuelles auf Sie zugeschnittenes Angebot zukommen.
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
                  "inline-flex h-12 items-center justify-center rounded-lg border border-[#1A1A1A]/15 px-8",
                  "text-sm font-semibold text-[#1A1A1A]",
                  "transition-all duration-200 hover:border-[#1A1A1A]/30 hover:bg-[#1A1A1A]/5"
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
