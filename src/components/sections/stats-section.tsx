"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useInView } from "motion/react";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
  description: string;
}

const stats: StatItem[] = [
  {
    target: 13,
    suffix: "+",
    label: "Mitarbeiter",
    description: "Spezialisten im Rechnungswesen",
  },
  {
    target: 500,
    suffix: "+",
    label: "Mandanten",
    description: "Vertrauen auf unsere Expertise",
  },
  {
    target: 20,
    suffix: "+",
    label: "Jahre Erfahrung",
    description: "In Buchhaltung & Beratung",
  },
  {
    target: 6,
    suffix: "",
    label: "Qualifikationen",
    description: "Von Bilanzbuchhalter bis Master",
  },
];

function useCountUp(
  target: number,
  isInView: boolean,
  duration: number = 2000
): number {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();

    function easeOutQuart(t: number): number {
      return 1 - Math.pow(1 - t, 4);
    }

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const currentValue = Math.round(easedProgress * target);

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [isInView, target, duration]);

  return count;
}

function StatCard({
  stat,
  index,
  isInView,
}: {
  stat: StatItem;
  index: number;
  isInView: boolean;
}) {
  const count = useCountUp(stat.target, isInView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      viewport={{ once: true }}
      className="relative flex flex-col items-center text-center px-6 py-8 md:py-10"
    >
      {/* Vertical divider on desktop (not on the first item) */}
      {index > 0 && (
        <span
          className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-16 bg-white/10"
          aria-hidden="true"
        />
      )}

      <span
        className="text-5xl md:text-6xl font-bold tracking-tight font-[DM_Sans]"
        style={{ color: "#C8102E" }}
      >
        {count}
        {stat.suffix}
      </span>

      <span className="mt-3 text-lg font-semibold text-white">
        {stat.label}
      </span>

      <span className="mt-1 text-sm text-white/60 max-w-[200px]">
        {stat.description}
      </span>
    </motion.div>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ backgroundColor: "#1A1A1A" }}
    >
      {/* Subtle gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(200,16,46,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Top red accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="h-[2px] origin-left"
        style={{ backgroundColor: "#C8102E" }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        {/* Section heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-14 text-center text-3xl md:text-4xl font-bold tracking-tight text-white font-[DM_Sans]"
        >
          Zahlen, die f&uuml;r sich sprechen
        </motion.h2>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
