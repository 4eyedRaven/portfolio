// All site copy lives here so the home page, /resume, /llms.txt and the
// structured data stay in step.

export const SITE_URL = "https://joshloughran.com";
export const EMAIL = "ContactJoshLoughran@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/josh-loughran/";
export const GITHUB = "https://github.com/4eyedRaven";

export const person = {
  name: "Josh Loughran",
  title: "Lead AI Product Designer",
  org: "Siemens Digital Industries Software",
  location: "Cincinnati, Ohio",
};

export const meta = {
  title: "Josh Loughran | Lead AI Product Designer",
  description:
    "Lead AI Product Designer at Siemens Digital Industries Software, working on AI in Designcenter and marine routing. I also build MCP servers and the apps around them.",
};

export const hero = {
  lede: "I design AI features for Designcenter and marine routing, the software engineers use to design machines, vehicles and ships. Most of that work is about trust: what the model is allowed to see, how it explains a suggestion, and how the engineer keeps the final say on every change.",
  body: "On my own time I build MCP servers for my projects, so an assistant can read live data from my car or my auction feeds and act only when I tell it to.",
};

export const siemens = {
  intro: [
    "I joined Siemens in 2014 as an application engineer and moved into product design in 2018. In November 2026 I became Lead AI Product Designer, leading design for AI in Designcenter and for marine routing.",
    "I'm also working on the Designcenter MCP integration, which connects Designcenter to AI assistants.",
  ],
  nx: {
    title: "AI inside Designcenter NX",
    body: "NX users are experts with years of habits, and they work on data their companies guard closely. AI has to earn its place there. I've led design and product requirements for NX's AI features since NX 9, and I own the privacy model for its assistant features.",
    features: [
      {
        name: "Command Prediction",
        text: "Learns each engineer's habits and offers the next likely command, so experienced users spend less time in menus. I've led every update since it first shipped.",
      },
      {
        name: "Selection Prediction",
        text: "Recognizes geometry similar to what the engineer picked and offers to select it, turning a long run of clicks into one. The engineer reviews the selection before anything changes.",
      },
    ],
    image: {
      src: "/nx-select-similar-faces-thumbnail.png",
      alt: "Select Similar Faces in NX",
      caption: "Select Similar Faces, part of Selection Prediction in NX.",
      width: 1536,
      height: 864,
    },
  },
  marine: {
    title: "Marine routing",
    body: "Routing is how pipe, cable tray and wiring are laid out through a ship, and mistakes are expensive once steel is cut. I'm the design lead and subject-matter expert for marine routing. I owned Routed System Designer end to end, and it has shipped. It takes the logical connections in a 2D system schematic and uses them to place pipe, fittings and equipment in the 3D model. I work directly with shipbuilders to decide where AI can help and where the engineer has to stay in control.",
  },
};

export const mcp = {
  title: "MCP servers I build and run",
  intro: "MCP (Model Context Protocol) gives an AI assistant a defined way to read data and call tools. I build servers for my own projects to work through the same questions I face at work: what the assistant can see, what it can change, and what needs my approval.",
  projects: [
    {
      name: "Voltbeam",
      text: "An iPhone app, written in Swift, that reads live battery and charging data from my EV through an OBD-II adapter. It sends that data to an EV route planner I host myself, which plans charging stops from the car's actual state instead of estimates. The planner is also an MCP server, so I can ask an assistant how far I can get or where to charge, and it answers from current data.",
    },
    {
      name: "Deal finder",
      text: "Every morning a job collects new lots from local liquidation auctions. An open-weight model running on my own hardware scores each lot on how well it fits what I'm looking for and how good the price is likely to be, and gives a one-line reason. I review the picks in an iOS app, or through an assistant connected to its MCP server. It learns from what I want and what I pass on, holds any change to my preferences until I approve it, and never places a bid.",
    },
  ],
};

export const randomRoster = {
  name: "RandomRoster",
  text: "A web app teachers use to put students into random groups and rotate them through stations. I built it for my wife's classroom. React, Node, Supabase, Vercel.",
  url: "https://randomroster.com",
  linkText: "randomroster.com",
  image: { src: "/student-grouping-app-thumbnail.jpg", alt: "RandomRoster app", width: 400, height: 229 },
};

export type Job = {
  title: string;
  org: string;
  when: string;
  logo: { src: string; alt: string };
  bullets: string[];
};

export const experience: Job[] = [
  {
    title: "Lead AI Product Designer",
    org: "Siemens Digital Industries Software",
    when: "November 2026 to present",
    logo: { src: "/siemens_logo.svg", alt: "Siemens logo" },
    bullets: [
      "Lead design for AI in Designcenter and for marine routing.",
      "Work on the Designcenter MCP integration.",
      "Set product requirements and the privacy model for AI features in NX.",
      "Work with shipbuilders to turn routing needs into product decisions.",
    ],
  },
  {
    title: "Senior Product Designer",
    org: "Siemens Digital Industries Software",
    when: "2018 to 2026",
    logo: { src: "/siemens_logo.svg", alt: "Siemens logo" },
    bullets: [
      "Led UX and requirements for NX's AI features, including Command Prediction, Selection Prediction and NX Design Copilot, across every release since NX 9.",
      "Owned Routed System Designer end to end; it has shipped.",
      "Prototyped an internal app builder with Claude Code and Daytona containers.",
    ],
  },
  {
    title: "Application Engineer",
    org: "Siemens Digital Industries Software",
    when: "2014 to 2018",
    logo: { src: "/siemens_logo.svg", alt: "Siemens logo" },
    bullets: [
      "Wrote thousands of automated tests for NX Routing Electrical, Routing Mechanical and the Teamcenter integration, cutting regressions.",
      "Worked with customers to turn real-world problems into test coverage and clear reports for developers.",
    ],
  },
  {
    title: "Engine Design Engineer",
    org: "Honda R&D",
    when: "2013 to 2014",
    logo: { src: "/honda_logo.svg", alt: "Honda logo" },
    bullets: [
      "Owned the high-pressure fuel system on a confidential engine program.",
      "Standardized one fuel feed hose across four vehicle platforms; it passed crash validation and reduced part complexity.",
    ],
  },
];

export const education = [
  {
    title: "BS Mechanical Engineering",
    detail: "",
    org: "University of Cincinnati",
    when: "2008 to 2013",
    logo: { src: "/uc_logo.svg", alt: "University of Cincinnati logo" },
  },
  {
    title: "SAFe POPM",
    detail: " (Product Owner / Product Manager)",
    org: "Scaled Agile",
    when: "2021",
    logo: { src: "/safe_logo.svg", alt: "SAFe logo" },
  },
];

export const skills = [
  {
    label: "AI",
    items: "Model Context Protocol, Claude Code, Azure OpenAI, AWS Bedrock, RAG, prompt design, local open-weight models",
  },
  { label: "Design", items: "Figma, interaction design, usability testing, privacy by design" },
  { label: "Engineering", items: "Swift, Python, TypeScript, React, Node.js, Supabase, Vercel, Docker, Git" },
  {
    label: "Domain",
    items: "Designcenter NX, Teamcenter, Routed System Designer, marine routing, electrical and mechanical routing",
  },
];

export const volunteer = [
  {
    name: "STEM Ambassador, Siemens.",
    text: "About ten years of outreach to more than 500 students: hands-on demos, mentoring, and talks on AI, CAD and software.",
    image: { src: "/stem-outreach.jpg", alt: "STEM outreach with students", contain: false },
  },
  {
    name: "Co-founder, 3D-printed face shields.",
    text: "At the start of COVID-19, coordinated nonprofits, hospitals, churches and volunteers to make and deliver more than 5,000 face shields.",
    image: { src: "/face-shields.jpg", alt: "3D-printed face shields", contain: false },
  },
  {
    name: "Engineer, Engineers Without Borders.",
    text: "Designed a water extraction and distribution system in Nyambogo, Tanzania, which now serves more than 5,000 residents.",
    image: { src: "/ewb-logo.svg", alt: "Engineers Without Borders logo", contain: true },
  },
];
