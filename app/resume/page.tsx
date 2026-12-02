import type { Metadata } from "next";
import { person } from "@/content/site";
import {
  ContactLines,
  EducationList,
  ExperienceList,
  SiteFooter,
  SiteHeader,
  SkillsList,
} from "@/components/Site";

export const metadata: Metadata = {
  title: `Resume | ${person.name}`,
  description: `Resume of ${person.name}, ${person.title} at ${person.org}.`,
  alternates: { canonical: "/resume" },
};

export default function Resume() {
  return (
    <main className="resume">
      <SiteHeader home={false} />
      <div className="hero">
        <h1>{person.name}</h1>
        <p className="title">
          {`${person.title}, ${person.org}`}
        </p>
        <p className="meta">{person.location}</p>
        <ContactLines />
      </div>

      <section aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        <ExperienceList />
      </section>

      <section aria-labelledby="education">
        <h2 id="education">Education</h2>
        <EducationList />
      </section>

      <section aria-labelledby="skills">
        <h2 id="skills">Skills</h2>
        <SkillsList />
      </section>

      <SiteFooter />
    </main>
  );
}
