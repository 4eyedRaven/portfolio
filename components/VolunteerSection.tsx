"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface VolunteerSectionProps {
  locale: any;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function VolunteerSection({ locale }: VolunteerSectionProps) {
  const labels = locale.labels || {};
  return (
    <div id="volunteer">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mb-16">
        <p className="text-xs font-body font-medium tracking-[0.2em] uppercase mb-3" style={{ color: "var(--amber)" }}>
          {labels.community || "Community"}
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">{locale.volunteer.title}</h2>
        <p className="text-muted-foreground font-body max-w-lg">
          {locale.volunteer.tagline || "Engineering isn't just a job. It's a responsibility."}
        </p>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-6">
        {locale.volunteer.roles.map((role: any, idx: number) => (
          <motion.div key={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
            className="card-hover-amber rounded-xl border border-border/50 overflow-hidden flex flex-col">
            {role.imageUrl && (
              <div className="relative w-full h-44">
                <Image src={role.imageUrl} alt={`${role.title} at ${role.organization}`} fill className="object-cover" />
              </div>
            )}
            <div className="p-6 flex flex-col flex-1 space-y-3">
              <div>
                <h3 className="font-display font-bold text-base leading-tight">{role.title}</h3>
                <p className="text-xs text-muted-foreground font-body mt-0.5">{role.organization}</p>
              </div>
              <p className="text-sm text-muted-foreground font-body leading-relaxed flex-1">{role.description}</p>
              {role.link && (
                <Link href={role.link} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-body font-medium w-fit transition-opacity hover:opacity-80"
                  style={{ color: "var(--amber)" }}>
                  {role.linkText || labels.learnMore || "Learn more"} →
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
