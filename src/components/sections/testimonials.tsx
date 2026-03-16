"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "PRJMA hat unsere gesamte Buchhaltung übernommen und wir können uns endlich voll auf unser Kerngeschäft konzentrieren. Die Zusammenarbeit ist professionell und unkompliziert.",
    author: "Michael Weber",
    company: "Weber Handwerk GmbH",
    role: "Geschäftsführer",
  },
  {
    quote:
      "Die Digitalisierung unserer Prozesse durch PRJMA war ein Gamechanger. Alles läuft jetzt schneller und effizienter. Das Team ist kompetent und immer erreichbar.",
    author: "Sandra Lehmann",
    company: "TechStart Solutions",
    role: "Gründerin & CEO",
  },
  {
    quote:
      "Als Gastronom hat man genug um die Ohren. Dass PRJMA sich um Buchhaltung und Lohn kümmert, gibt mir die Freiheit, mich auf meine Gäste zu konzentrieren.",
    author: "Thomas Richter",
    company: "Richters Restaurant",
    role: "Inhaber",
  },
  {
    quote:
      "Die Controlling-Reports von PRJMA geben uns eine klare Übersicht über unsere Finanzen. Endlich treffen wir Entscheidungen auf Basis solider Zahlen.",
    author: "Dr. Anna Berger",
    company: "Berger Consulting AG",
    role: "Vorstandsvorsitzende",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(next, 5000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused, next]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  const testimonial = testimonials[current];

  return (
    <section className="bg-[#F5F5F5] py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#1A1A1A] md:text-4xl">
            Was unsere Mandanten sagen
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#C8102E]" />
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          {/* Navigation arrows */}
          <button
            onClick={prev}
            aria-label="Vorheriges Testimonial"
            className={cn(
              "absolute -left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-md transition-colors hover:bg-[#C8102E] hover:text-white",
              "md:-left-14"
            )}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            onClick={next}
            aria-label="Nächstes Testimonial"
            className={cn(
              "absolute -right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 shadow-md transition-colors hover:bg-[#C8102E] hover:text-white",
              "md:-right-14"
            )}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Card area */}
          <div
            className="relative overflow-hidden"
            aria-live="polite"
            aria-atomic="true"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <div className="rounded-2xl bg-white p-8 shadow-lg md:p-12">
                  {/* Red accent bar */}
                  <div className="mb-8 h-1 w-12 rounded-full bg-[#C8102E]" />

                  {/* Quote icon */}
                  <Quote className="mb-6 h-10 w-10 text-[#C8102E]" />

                  {/* Quote text */}
                  <blockquote className="mb-8 text-lg italic leading-relaxed text-[#1A1A1A] md:text-xl">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div>
                    <p className="font-semibold text-[#1A1A1A]">
                      {testimonial.author}
                    </p>
                    <p className="text-sm text-gray-500">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot indicators */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                aria-label={`Testimonial ${index + 1} anzeigen`}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  index === current
                    ? "w-8 bg-[#C8102E]"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
