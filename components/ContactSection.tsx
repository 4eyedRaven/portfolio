"use client";

import { motion } from "framer-motion";
import { MailIcon, LinkedinIcon, GithubIcon, MapPinIcon } from "lucide-react";

interface ContactSectionProps {
  locale: any;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function ContactSection({ locale }: ContactSectionProps) {
  const { contactDetails } = locale.contact;
  const labels = locale.labels || {};

  return (
    <div id="contact">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mb-16">
        <p className="text-xs font-body font-medium tracking-[0.2em] uppercase mb-3" style={{ color: "var(--amber)" }}>
          {labels.contact || "Contact"}
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">{locale.contact.title}</h2>
        <p className="text-muted-foreground font-body max-w-lg text-lg">{locale.contact.tagline}</p>
      </motion.div>

      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl">
        <a href={`mailto:${contactDetails.email}`}
          className="card-hover-amber flex items-center gap-3 p-4 rounded-xl border border-border/50 transition-colors group">
          <MailIcon className="h-5 w-5 flex-shrink-0" style={{ color: "var(--amber)" }} />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground font-body mb-0.5">Email</p>
            <p className="text-sm font-body font-medium truncate group-hover:underline">{contactDetails.email}</p>
          </div>
        </a>
        <a href="https://linkedin.com/in/josh-loughran/" target="_blank" rel="noopener noreferrer"
          className="card-hover-amber flex items-center gap-3 p-4 rounded-xl border border-border/50 transition-colors group">
          <LinkedinIcon className="h-5 w-5 flex-shrink-0" style={{ color: "var(--amber)" }} />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground font-body mb-0.5">LinkedIn</p>
            <p className="text-sm font-body font-medium truncate group-hover:underline">{contactDetails.linkedin}</p>
          </div>
        </a>
        <a href="https://github.com/4eyedRaven" target="_blank" rel="noopener noreferrer"
          className="card-hover-amber flex items-center gap-3 p-4 rounded-xl border border-border/50 transition-colors group">
          <GithubIcon className="h-5 w-5 flex-shrink-0" style={{ color: "var(--amber)" }} />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground font-body mb-0.5">GitHub</p>
            <p className="text-sm font-body font-medium truncate group-hover:underline">{contactDetails.github}</p>
          </div>
        </a>
        <div className="card-hover-amber flex items-center gap-3 p-4 rounded-xl border border-border/50">
          <MapPinIcon className="h-5 w-5 flex-shrink-0" style={{ color: "var(--amber)" }} />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground font-body mb-0.5">Location</p>
            <p className="text-sm font-body font-medium">{contactDetails.location}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
