"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Calendar,
} from "lucide-react";
import { contact, siteConfig, impressum } from "@/data/site-content";

export default function KontaktPage() {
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
              Kontakt
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Wir freuen uns auf Ihre Nachricht
            </p>
          </motion.div>
        </div>
      </section>

      {/* Split Layout */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-[DM_Sans] text-2xl font-bold text-[#1A1A1A] md:text-3xl">
                So erreichen Sie uns
              </h2>
              <div className="mt-2 h-[2px] w-12 bg-[#C8102E]" />

              <div className="mt-10 flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F5F5]">
                    <MapPin
                      className="h-5 w-5 text-[#C8102E]"
                      strokeWidth={1.8}
                    />
                  </div>
                  <div>
                    <p className="font-medium text-[#1A1A1A]">Adresse</p>
                    <p className="mt-1 text-[#1A1A1A]/70">
                      {contact.address.street}
                      <br />
                      {contact.address.zip} {contact.address.city}
                    </p>
                    <a
                      href={contact.googleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#C8102E] transition-colors hover:text-[#A00D24]"
                    >
                      Auf Google Maps anzeigen
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F5F5]">
                    <Phone
                      className="h-5 w-5 text-[#C8102E]"
                      strokeWidth={1.8}
                    />
                  </div>
                  <div>
                    <p className="font-medium text-[#1A1A1A]">Telefon</p>
                    <a
                      href={contact.phoneTel}
                      className="mt-1 text-[#1A1A1A]/70 transition-colors hover:text-[#C8102E]"
                    >
                      {contact.phone}
                    </a>
                    <p className="mt-0.5 text-sm text-[#1A1A1A]/50">
                      Fax: {contact.fax}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F5F5]">
                    <Mail
                      className="h-5 w-5 text-[#C8102E]"
                      strokeWidth={1.8}
                    />
                  </div>
                  <div>
                    <p className="font-medium text-[#1A1A1A]">E-Mail</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 text-[#C8102E] transition-colors hover:text-[#A00D24]"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Calendly */}
              <a
                href={siteConfig.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-10 inline-flex items-center gap-2 rounded-lg bg-[#C8102E] px-6 py-3",
                  "text-sm font-semibold text-white shadow-lg shadow-[#C8102E]/25",
                  "transition-all duration-200 hover:bg-[#A00D24] hover:shadow-[#C8102E]/40"
                )}
              >
                <Calendar className="h-4 w-4" strokeWidth={1.8} />
                Termin online buchen
              </a>

              {/* Legal Note */}
              <p className="mt-8 text-xs leading-relaxed text-[#1A1A1A]/40">
                {impressum.disclaimer}
              </p>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="rounded-2xl bg-[#F5F5F5] p-8 md:p-10">
                <h3 className="font-[DM_Sans] text-xl font-semibold text-[#1A1A1A]">
                  Nachricht senden
                </h3>
                <form
                  className="mt-6 flex flex-col gap-5"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-[#1A1A1A]/70"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className={cn(
                        "w-full rounded-lg border border-[#1A1A1A]/10 bg-white px-4 py-3",
                        "text-[#1A1A1A] placeholder:text-[#1A1A1A]/30",
                        "transition-colors focus:border-[#C8102E] focus:outline-none focus:ring-1 focus:ring-[#C8102E]"
                      )}
                      placeholder="Ihr vollständiger Name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-[#1A1A1A]/70"
                    >
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className={cn(
                        "w-full rounded-lg border border-[#1A1A1A]/10 bg-white px-4 py-3",
                        "text-[#1A1A1A] placeholder:text-[#1A1A1A]/30",
                        "transition-colors focus:border-[#C8102E] focus:outline-none focus:ring-1 focus:ring-[#C8102E]"
                      )}
                      placeholder="ihre@email.de"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="telefon"
                      className="mb-1.5 block text-sm font-medium text-[#1A1A1A]/70"
                    >
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="telefon"
                      name="telefon"
                      className={cn(
                        "w-full rounded-lg border border-[#1A1A1A]/10 bg-white px-4 py-3",
                        "text-[#1A1A1A] placeholder:text-[#1A1A1A]/30",
                        "transition-colors focus:border-[#C8102E] focus:outline-none focus:ring-1 focus:ring-[#C8102E]"
                      )}
                      placeholder="+49 ..."
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nachricht"
                      className="mb-1.5 block text-sm font-medium text-[#1A1A1A]/70"
                    >
                      Nachricht *
                    </label>
                    <textarea
                      id="nachricht"
                      name="nachricht"
                      required
                      rows={5}
                      className={cn(
                        "w-full resize-none rounded-lg border border-[#1A1A1A]/10 bg-white px-4 py-3",
                        "text-[#1A1A1A] placeholder:text-[#1A1A1A]/30",
                        "transition-colors focus:border-[#C8102E] focus:outline-none focus:ring-1 focus:ring-[#C8102E]"
                      )}
                      placeholder="Wie können wir Ihnen helfen?"
                    />
                  </div>

                  <button
                    type="submit"
                    className={cn(
                      "inline-flex h-12 items-center justify-center rounded-lg bg-[#C8102E] px-8",
                      "font-[DM_Sans] text-sm font-semibold text-white",
                      "transition-all duration-200 hover:bg-[#A00D24] hover:shadow-lg hover:shadow-[#C8102E]/25"
                    )}
                  >
                    Nachricht senden
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
