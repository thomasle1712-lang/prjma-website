import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const footerNav = [
  { label: "Leistungen", href: "/leistungen" },
  { label: "Wir für Sie", href: "/wir-fuer-sie" },
  { label: "Wer wir sind", href: "/wer-wir-sind" },
  { label: "Karriere", href: "/karriere" },
  { label: "Kontakt", href: "/kontakt" },
];

const legalNav = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
  { label: "AGB", href: "/agb" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/prjma_unternehmensberatung/",
    icon: Instagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/prjma",
    icon: Facebook,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/leonidas-prjma-unternehmensberatungs-gmbh/about/",
    icon: Linkedin,
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#1A1A1A] text-white">
      {/* Red accent line */}
      <div className="h-1 bg-gradient-to-r from-[#C8102E] via-[#C8102E] to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logos/PRJMA_Logo_signet_weiss.svg"
                alt="PRJMA"
                width={130}
                height={44}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-white/50 max-w-xs">
              Ihre Unternehmensberatung für nachhaltiges Wachstum und
              strategische Exzellenz.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300",
                    "bg-white/5 text-white/50 hover:bg-[#C8102E] hover:text-white hover:scale-105"
                  )}
                >
                  <social.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/30 mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white hover:pl-1 transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/30 mb-5">
              Kontakt
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://maps.google.com/?q=Schlehenstrasse+6+90542+Eckental"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#C8102E] group-hover:scale-110 transition-transform" />
                  <span>
                    Schlehenstraße 6
                    <br />
                    90542 Eckental/Brand
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+4991262984000"
                  className="group flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 flex-shrink-0 text-[#C8102E] group-hover:scale-110 transition-transform" />
                  +49 9126/298 40-0
                </a>
              </li>
              <li>
                <a
                  href="mailto:unternehmensberatung@prjma.de"
                  className="group flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 flex-shrink-0 text-[#C8102E] group-hover:scale-110 transition-transform" />
                  unternehmensberatung@prjma.de
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/30 mb-5">
              Rechtliches
            </h3>
            <ul className="space-y-3">
              {legalNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white hover:pl-1 transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl bg-white/5 p-4">
              <p className="text-xs leading-relaxed text-white/40">
                Unsere Tätigkeiten führen wir gemäß § 6 Abs. 4
                Steuerberatungsgesetz aus.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} P R J M A
            Unternehmensberatungs GmbH. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-6">
            {legalNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
