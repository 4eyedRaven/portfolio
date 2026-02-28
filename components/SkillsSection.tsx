"use client";

import { motion } from "framer-motion";

interface SkillsSectionProps {
  locale: any;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const categoryIcons: Record<string, string> = {
  ai: "◈", ux: "◇", dev: "◉", domain: "◎",
};

export default function SkillsSection({ locale }: SkillsSectionProps) {
  const labels = locale.labels || {};
  return (
    <div id="skills" className="container max-w-5xl mx-auto">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mb-10">
        <p className="text-xs font-body font-medium tracking-[0.2em] uppercase mb-3" style={{ color: "var(--amber)" }}>
          {labels.capabilities || "Capabilities"}
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">{locale.skills.title}</h2>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {Object.entries(locale.skills.categories).map(([key, cat]: [string, any], idx: number) => (
          <motion.div key={key} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
            className="card-hover-amber rounded-xl border border-border/50 p-6 space-y-4">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-lg" style={{ color: "var(--amber)" }}>{categoryIcons[key] || "◆"}</span>
              <h3 className="font-display font-bold text-base">{cat.label}</h3>
              {key === "domain" && (
                <span className="ml-auto text-xs font-body px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "var(--amber-subtle)", color: "var(--amber)", border: "1px solid var(--amber-border)" }}>
                  {labels.differentiator || "differentiator"}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill: string, i: number) => (
                <span key={i} className="text-xs font-body px-2.5 py-1 rounded-md bg-muted/50 text-muted-foreground border border-border/40">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
