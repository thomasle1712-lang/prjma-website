"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Leistungen", href: "/leistungen" },
  { label: "Wir für Sie", href: "/wir-fuer-sie" },
  { label: "Wer wir sind", href: "/wer-wir-sind" },
  { label: "Karriere", href: "/karriere" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-7xl rounded-2xl transition-all duration-500",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-gray-100"
            : "bg-transparent"
        )}
      >
        <nav className="flex items-center justify-between px-6 py-3 lg:px-8">
          {/* Logo */}
          <Link href="/" className="relative z-10 flex-shrink-0">
            <Image
              src={
                scrolled
                  ? "/images/logos/PRJMA_Logo_signet_rot.svg"
                  : "/images/logos/PRJMA_Logo_signet_weiss.svg"
              }
              alt="PRJMA"
              width={120}
              height={40}
              className="h-9 w-auto transition-all duration-300"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 rounded-lg group",
                  scrolled
                    ? "text-[#1A1A1A] hover:text-[#C8102E]"
                    : "text-white/90 hover:text-white"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute bottom-0.5 left-4 right-4 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full",
                    scrolled ? "bg-[#C8102E]" : "bg-white"
                  )}
                />
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/kontakt"
              className={cn(
                "hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300",
                "bg-[#C8102E] text-white hover:bg-[#a50d24] hover:shadow-lg hover:shadow-red-500/20",
                "active:scale-[0.97]"
              )}
            >
              <Phone className="w-4 h-4" />
              Termin buchen
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "lg:hidden relative z-10 p-2 rounded-xl transition-colors duration-300",
                scrolled
                  ? "text-[#1A1A1A] hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              )}
              aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Slide-in Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-50 h-full w-[85vw] max-w-sm bg-[#1A1A1A] lg:hidden"
            >
              <div className="flex flex-col h-full">
                {/* Panel Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                  <Image
                    src="/images/logos/PRJMA_Logo_signet_weiss.svg"
                    alt="PRJMA"
                    width={100}
                    height={34}
                    className="h-8 w-auto"
                  />
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 text-white/70 hover:text-white rounded-xl hover:bg-white/10 transition-colors"
                    aria-label="Menü schließen"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 px-6 py-8">
                  <ul className="space-y-1">
                    {navLinks.map((link, i) => (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center py-3.5 text-lg font-medium text-white/80 hover:text-white hover:pl-2 transition-all duration-200 border-b border-white/5"
                        >
                          {link.label}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                {/* Panel Footer */}
                <div className="px-6 py-6 border-t border-white/10">
                  <Link
                    href="/kontakt"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-[#C8102E] text-white font-semibold rounded-xl hover:bg-[#a50d24] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Termin buchen
                  </Link>
                  <a
                    href="tel:+4991262984000"
                    className="flex items-center justify-center gap-2 mt-3 text-sm text-white/50 hover:text-white/80 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    +49 9126/298 40-0
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
