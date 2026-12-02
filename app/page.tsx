import Image from "next/image";
import { hero, mcp, person, randomRoster, siemens, volunteer } from "@/content/site";
import {
  ContactLines,
  EducationList,
  ExperienceList,
  SiteFooter,
  SiteHeader,
  SkillsList,
} from "@/components/Site";

export default function Home() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <main>
        <SiteHeader />

        <div className="hero" id="content">
          <Image src="/josh_headshot.jpg" alt={person.name} width={88} height={88} priority />
          <h1>{person.name}</h1>
          <p className="title">
            {`${person.title}, ${person.org}`}
          </p>
          <p className="lede">{hero.lede}</p>
          <p>{hero.body}</p>
        </div>

        <section aria-labelledby="work">
          <h2 id="work">Work at Siemens</h2>
          {siemens.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <h3>{siemens.nx.title}</h3>
          <p>{siemens.nx.body}</p>
          <dl>
            {siemens.nx.features.map((f) => (
              <div key={f.name}>
                <dt>{f.name}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
          <figure className="shot">
            <Image
              src={siemens.nx.image.src}
              alt={siemens.nx.image.alt}
              width={siemens.nx.image.width}
              height={siemens.nx.image.height}
            />
            <figcaption>{siemens.nx.image.caption}</figcaption>
          </figure>

          <h3>{siemens.marine.title}</h3>
          <p>{siemens.marine.body}</p>
        </section>

        <section aria-labelledby="projects">
          <h2 id="projects">{mcp.title}</h2>
          <p>{mcp.intro}</p>
          {mcp.projects.map((p) => (
            <div key={p.name}>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="other">
          <h2 id="other">Other projects</h2>
          <figure className="shot">
            <Image
              src={randomRoster.image.src}
              alt={randomRoster.image.alt}
              width={randomRoster.image.width}
              height={randomRoster.image.height}
            />
          </figure>
          <p>
            <strong>{`${randomRoster.name}.`}</strong>{` ${randomRoster.text} `}
            <a href={randomRoster.url}>{randomRoster.linkText}</a>
          </p>
        </section>

        <section aria-labelledby="experience">
          <h2 id="experience">Experience</h2>
          <ExperienceList />
          <h3>Education</h3>
          <EducationList />
        </section>

        <section aria-labelledby="skills">
          <h2 id="skills">Skills</h2>
          <SkillsList />
        </section>

        <section aria-labelledby="volunteer">
          <h2 id="volunteer">Volunteer</h2>
          {volunteer.map((v) => (
            <div className="media" key={v.name}>
              <img
                src={v.image.src}
                alt={v.image.alt}
                width={88}
                height={88}
                className={v.image.contain ? "contain" : undefined}
                loading="lazy"
              />
              <p>
                <strong>{v.name}</strong>{` ${v.text}`}
              </p>
            </div>
          ))}
        </section>

        <section aria-labelledby="contact">
          <h2 id="contact">Contact</h2>
          <ContactLines />
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
