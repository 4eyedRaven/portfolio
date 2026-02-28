"use client";

import { motion } from "framer-motion";
import ExperienceSection from "./ExperienceSection";
import EducationSection from "./EducationSection";

interface BackgroundSectionProps {
  locale: any;
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function BackgroundSection({ locale }: BackgroundSectionProps) {
  return (
    <div id="background" className="container max-w-5xl mx-auto">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mb-16">
        <p className="text-xs font-body font-medium tracking-[0.2em] uppercase mb-3" style={{ color: "var(--amber)" }}>
          {locale.labels?.background || "Background"}
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">{locale.background.title}</h2>
        <p className="text-muted-foreground font-body max-w-lg">{locale.background.subtitle}</p>
      </motion.div>
      <div className="space-y-16">
        <ExperienceSection locale={locale} />
        <EducationSection locale={locale} />
      </div>
    </div>
  );
}
