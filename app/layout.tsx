import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import {
  EMAIL,
  GITHUB,
  LINKEDIN,
  SITE_URL,
  education,
  mcp,
  meta,
  person,
  randomRoster,
  siemens,
} from "@/content/site";
import "./globals.css";

// next/font downloads these at build time and serves them from this site.
const serif = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f5f6f7",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/" },
  authors: [{ name: person.name, url: SITE_URL }],
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: SITE_URL,
    siteName: person.name,
    images: [{ url: "/josh_headshot.jpg", width: 378, height: 378, alt: person.name }],
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: meta.title,
    description: meta.description,
    images: ["/josh_headshot.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon/android-icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/favicon/apple-icon-180x180.png", sizes: "180x180", type: "image/png" }],
    shortcut: { url: "/favicon/favicon.ico" },
  },
  manifest: "/favicon/manifest.json",
};

const by = { "@type": "Person", name: person.name };

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: person.name,
    url: SITE_URL,
    email: `mailto:${EMAIL}`,
    image: `${SITE_URL}/josh_headshot.jpg`,
    jobTitle: person.title,
    description: meta.description,
    worksFor: {
      "@type": "Organization",
      name: person.org,
      url: "https://www.sw.siemens.com",
    },
    homeLocation: { "@type": "Place", name: person.location },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Cincinnati",
      url: "https://www.uc.edu",
    },
    hasCredential: education
      .filter((e) => e.title === "SAFe POPM")
      .map((e) => ({
        "@type": "EducationalOccupationalCredential",
        name: `${e.title}${e.detail}`.trim(),
        recognizedBy: { "@type": "Organization", name: e.org },
      })),
    knowsAbout: [
      "AI product design",
      "Model Context Protocol",
      "Human-in-the-loop design",
      "Privacy by design",
      "Designcenter NX",
      "Routed System Designer",
      "Marine routing",
      "CAD and PLM software",
      "Swift",
      "TypeScript",
      "Python",
    ],
    sameAs: [LINKEDIN, GITHUB],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${person.name}: selected work`,
    itemListElement: [
      {
        name: siemens.nx.title,
        description: `${siemens.nx.features.map((f) => f.name).join(" and ")}. ${siemens.nx.body}`,
        url: `${SITE_URL}/#work`,
      },
      {
        name: "Routed System Designer",
        description: siemens.marine.body,
        url: `${SITE_URL}/#work`,
      },
      ...mcp.projects.map((p) => ({ name: p.name, description: p.text, url: `${SITE_URL}/#projects` })),
      { name: randomRoster.name, description: randomRoster.text, url: randomRoster.url },
    ].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "CreativeWork", ...item, creator: by },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: meta.title,
    url: SITE_URL,
    description: meta.description,
    author: { "@id": `${SITE_URL}/#person` },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
