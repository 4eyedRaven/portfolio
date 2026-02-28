"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface EducationSectionProps {
  locale: any;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function EducationSection({ locale }: EducationSectionProps) {
  return (
    <div>
      <h3 className="font-display text-2xl font-bold mb-8">{locale.education.title}</h3>
      <div className="space-y-6">
        {locale.education.institutions.map((inst: any, idx: number) => (
          <motion.div
            key={idx}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="card-hover-amber rounded-xl border border-border/50 p-6"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 bg-white rounded-md p-1.5">
                  <Image
                    src={
                      inst.degree.includes("Bachelor") || inst.degree.includes("Laurea") || inst.degree.includes("Licence")
                        ? "/uc_logo.svg"
                        : "/safe_logo.svg"
                    }
                    alt={inst.logoAlt}
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-base leading-tight">{inst.degree}</h4>
                  <p className="text-sm text-muted-foreground font-body">{inst.school}</p>
                </div>
              </div>
              <span
                className="text-xs font-body font-medium px-3 py-1 rounded-full border w-fit whitespace-nowrap"
                style={{ borderColor: "var(--amber-border)", color: "var(--amber)", backgroundColor: "var(--amber-subtle)" }}
              >
                {inst.duration}
              </span>
            </div>
            <ul className="space-y-2 pl-1">
              {inst.bullets.map((bullet: string, i: number) => (
                <li key={i} className="flex gap-3 text-sm text-muted-foreground font-body leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--amber)" }} />
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
