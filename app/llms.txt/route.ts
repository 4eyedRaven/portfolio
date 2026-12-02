import {
  EMAIL,
  GITHUB,
  LINKEDIN,
  SITE_URL,
  education,
  experience,
  hero,
  mcp,
  meta,
  person,
  randomRoster,
  siemens,
  skills,
} from "@/content/site";

export const dynamic = "force-static";

// Plain-text summary for language models, following the llms.txt convention.
function build(): string {
  const lines: string[] = [
    `# ${person.name}`,
    "",
    `> ${meta.description}`,
    "",
    hero.lede,
    "",
    hero.body,
    "",
    "## Pages",
    "",
    `- [Home](${SITE_URL}/): work, projects, experience and contact`,
    `- [Resume](${SITE_URL}/resume): experience, education and skills`,
    "",
    "## Work at Siemens",
    "",
    ...siemens.intro.flatMap((p) => [p, ""]),
    `### ${siemens.nx.title}`,
    "",
    siemens.nx.body,
    "",
    ...siemens.nx.features.map((f) => `- ${f.name}: ${f.text}`),
    "",
    `### ${siemens.marine.title}`,
    "",
    siemens.marine.body,
    "",
    `## ${mcp.title}`,
    "",
    mcp.intro,
    "",
    ...mcp.projects.map((p) => `- ${p.name}: ${p.text}`),
    "",
    "## Other projects",
    "",
    `- [${randomRoster.name}](${randomRoster.url}): ${randomRoster.text}`,
    "",
    "## Experience",
    "",
    ...experience.flatMap((j) => [
      `### ${j.title}, ${j.org} (${j.when})`,
      "",
      ...j.bullets.map((b) => `- ${b}`),
      "",
    ]),
    "## Education",
    "",
    ...education.map((e) => `- ${e.title}${e.detail}, ${e.org}, ${e.when}`),
    "",
    "## Skills",
    "",
    ...skills.map((s) => `- ${s.label}: ${s.items}`),
    "",
    "## Contact",
    "",
    `- Email: ${EMAIL}`,
    `- LinkedIn: ${LINKEDIN}`,
    `- GitHub: ${GITHUB}`,
    "",
  ];
  return lines.join("\n");
}

export function GET() {
  return new Response(build(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
