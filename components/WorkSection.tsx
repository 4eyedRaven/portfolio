"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import VideoPlayer from "./VideoPlayer";

interface WorkSectionProps {
  locale: any;
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function Tag({ label }: { label: string }) {
  return (
    <span className="text-xs font-body px-2.5 py-1 rounded-md border"
      style={{ borderColor: "var(--amber-border)", backgroundColor: "var(--amber-subtle)", color: "var(--amber)" }}>
      {label}
    </span>
  );
}

function FeaturedCard({ project, locale }: { project: any; locale: any }) {
  const hasMedia = !!(project.videoId || project.imageUrl);
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
      className="card-hover-amber rounded-xl border border-border/50 overflow-hidden">
      <div className={`flex flex-col ${hasMedia ? "lg:flex-row lg:items-stretch" : ""}`}>
        {hasMedia && (
          <div className="lg:w-2/5 flex-shrink-0 relative bg-muted/30 min-h-[220px]">
            {project.videoId ? (
              <VideoPlayer videoId={project.videoId} thumbnailUrl={project.thumbnailUrl} alt={project.imageAlt} locale={locale} />
            ) : (
              <Image src={project.imageUrl} alt={project.imageAlt} fill className="object-cover" />
            )}
          </div>
        )}
        <div className={`flex-1 p-7 space-y-5 ${!hasMedia ? "md:p-10" : ""}`}>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold mb-1">{project.title}</h3>
            <p className="text-sm text-muted-foreground font-body">{project.subtitle}</p>
          </div>
          <p className="text-muted-foreground font-body leading-relaxed text-sm md:text-base">{project.description}</p>
          {project.subFeatures && (
            <div className={`space-y-4 ${!hasMedia ? "grid md:grid-cols-3 md:gap-6 md:space-y-0" : ""}`}>
              {project.subFeatures.map((sf: any, i: number) => (
                <div key={i} className="pl-4 border-l-2" style={{ borderColor: "var(--amber-border)" }}>
                  <p className="text-sm font-semibold font-body mb-1">{sf.title}</p>
                  <p className="text-xs text-muted-foreground font-body leading-relaxed">{sf.description}</p>
                </div>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag: string, i: number) => <Tag key={i} label={tag} />)}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function WorkSection({ locale }: WorkSectionProps) {
  const { featured, supporting, airplane } = locale.work;
  const labels = locale.labels || {};

  return (
    <div id="work" className="container max-w-5xl mx-auto">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="mb-16">
        <p className="text-xs font-body font-medium tracking-[0.2em] uppercase mb-3" style={{ color: "var(--amber)" }}>
          {labels.selectedWork || "Selected Work"}
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">{locale.work.title}</h2>
        <p className="text-muted-foreground font-body max-w-lg">{locale.work.subtitle}</p>
      </motion.div>

      <div className="space-y-8 mb-8">
        {featured.map((project: any) => <FeaturedCard key={project.id} project={project} locale={locale} />)}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {supporting.map((project: any) => (
          <motion.div key={project.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
            className="card-hover-amber rounded-xl border border-border/50 overflow-hidden flex flex-col">
            {project.imageUrl && (
              <div className="relative h-40 bg-muted/30">
                <Image src={project.imageUrl} alt={project.imageAlt || project.title} fill className="object-cover" />
              </div>
            )}
            <div className="p-6 flex flex-col flex-1 space-y-4">
              <div>
                <h3 className="font-display text-lg font-bold mb-1">{project.title}</h3>
                <p className="text-xs text-muted-foreground font-body">{project.subtitle}</p>
              </div>
              <p className="text-sm text-muted-foreground font-body leading-relaxed flex-1">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag: string, i: number) => <Tag key={i} label={tag} />)}
              </div>
              {project.link && (
                <Link href={project.link} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-body font-medium transition-opacity hover:opacity-80 mt-1 w-fit"
                  style={{ color: "var(--amber)" }}>
                  {project.linkText} →
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
        className="rounded-xl border border-border/30 overflow-hidden" style={{ backgroundColor: "var(--amber-subtle)" }}>
        <div className="flex flex-col sm:flex-row items-center gap-6 p-8">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex-shrink-0 rounded-xl overflow-hidden">
            <Image src={airplane.imageUrl} alt={airplane.imageAlt} fill className="object-cover" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold mb-3" style={{ color: "var(--amber)" }}>{airplane.title}</h3>
            <p className="text-sm text-muted-foreground font-body leading-relaxed italic max-w-xl">{airplane.description}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
