import Link from "next/link";
import { EMAIL, GITHUB, LINKEDIN, education, experience, person, skills } from "@/content/site";

export function SiteHeader({ home = true }: { home?: boolean }) {
  const h = home ? "" : "/";
  return (
    <header className="top">
      <Link href="/" className="site">
        {person.name}
      </Link>
      <nav aria-label="Main">
        <a href={`${h}#work`}>Work</a>
        <a href={`${h}#projects`}>Projects</a>
        <Link href="/resume">Resume</Link>
        <a href={`${h}#contact`}>Contact</a>
      </nav>
    </header>
  );
}

function Logo({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="logo">
      <img src={src} alt={alt} width={40} height={40} />
    </span>
  );
}

export function ExperienceList() {
  return (
    <>
      {experience.map((job) => (
        <div className="job" key={job.title}>
          <Logo {...job.logo} />
          <div>
            <h3 className="role">
              <strong>{job.title}</strong>{`, ${job.org}`}
            </h3>
            <p className="when">{job.when}</p>
            <ul>
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </>
  );
}

export function EducationList() {
  return (
    <>
      {education.map((e) => (
        <div className="job" key={e.title}>
          <Logo {...e.logo} />
          <div>
            <p className="role">
              <strong>{e.title}</strong>
              {`${e.detail}, ${e.org}`}
            </p>
            <p className="when">{e.when}</p>
          </div>
        </div>
      ))}
    </>
  );
}

export function SkillsList() {
  return (
    <dl className="skills">
      {skills.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.items}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ContactLines() {
  return (
    <>
      <p>
        Email is the best way to reach me: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <p>
        <a href={LINKEDIN}>LinkedIn</a> &nbsp;·&nbsp; <a href={GITHUB}>GitHub</a>
      </p>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <p>
        {`© ${new Date().getFullYear()} ${person.name}`}
      </p>
    </footer>
  );
}
