"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface HeroSectionProps {
  locale: any;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: i * 0.1 },
  }),
};

export default function HeroSection({ locale }: HeroSectionProps) {
  const title: string = locale.hero.title;
  const accentWord: string = locale.hero.accentWord || "AI";
  const parts = title.split(accentWord);

  return (
    <div id="about" className="min-h-[calc(100vh-4rem)] flex items-center">
      <div className="w-full flex flex-col-reverse md:flex-row md:items-center gap-10 md:gap-12 lg:gap-20 py-16 md:py-20">
        {/* Content */}
        <div className="flex-1 min-w-0 space-y-7">
          <motion.p
            custom={0} initial="hidden" animate="visible" variants={fadeUp}
            className="text-xs font-body font-medium tracking-[0.2em] uppercase"
            style={{ color: "var(--amber)" }}
          >
            {locale.labels?.portfolio || "Portfolio"}
          </motion.p>

          <motion.h1
            custom={1} initial="hidden" animate="visible" variants={fadeUp}
            className="font-display font-extrabold tracking-tight leading-[1.05] text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl"
          >
            {parts[0]}
            <span style={{ color: "var(--amber)" }}>{accentWord}</span>
            {parts[1]}
          </motion.h1>

          <motion.p
            custom={2} initial="hidden" animate="visible" variants={fadeUp}
            className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed font-body"
          >
            {locale.hero.subtitle}
          </motion.p>

          <motion.p
            custom={3} initial="hidden" animate="visible" variants={fadeUp}
            className="text-sm text-muted-foreground/80 max-w-xl leading-relaxed font-body"
          >
            {locale.hero.body}
          </motion.p>

          <motion.div
            custom={4} initial="hidden" animate="visible" variants={fadeUp}
            className="flex flex-wrap gap-2"
          >
            {Object.values(locale.hero.badges).map((badge: any, i: number) => (
              <span
                key={i}
                className="text-xs font-body font-medium px-3 py-1.5 rounded-full border"
                style={{ borderColor: "var(--amber-border)", backgroundColor: "var(--amber-subtle)", color: "var(--amber)" }}
              >
                {badge}
              </span>
            ))}
          </motion.div>

          <motion.div
            custom={5} initial="hidden" animate="visible" variants={fadeUp}
            className="flex flex-wrap gap-4 pt-1"
          >
            <Link
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body font-medium text-sm transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--amber-bg)", color: "#1a1a1a" }}
            >
              {locale.hero.buttons.work}
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-body font-medium text-sm border border-border hover:border-[color:var(--amber-border)] transition-colors"
            >
              {locale.hero.buttons.contact}
            </Link>
          </motion.div>
        </div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="flex-shrink-0 flex justify-center md:justify-end"
        >
          <div
            className="relative w-48 h-48 sm:w-60 sm:h-60 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-2xl overflow-hidden"
            style={{ boxShadow: "0 0 0 2px var(--amber-border), 0 24px 60px rgba(0,0,0,0.3)" }}
          >
            <Image
              src="/josh_headshot.jpg"
              alt={locale.hero.imageAlt}
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
