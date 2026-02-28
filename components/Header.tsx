"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import MobileNav from "./MobileNav";
import { ModeToggle } from "@/components/ModeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";

interface HeaderProps {
  locale: any;
  lang: string;
  setLang: (lang: string) => void;
}

const navItems = [
  { key: "about", href: "#about" },
  { key: "background", href: "#background" },
  { key: "work", href: "#work" },
  { key: "volunteer", href: "#volunteer" },
  { key: "contact", href: "#contact" },
];

export default function Header({ locale, lang, setLang }: HeaderProps) {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const ids = navItems.map((n) => n.key === "background" ? "background" : n.key);
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 backdrop-blur-sm bg-background/80">
      <div className="container flex h-16 items-center justify-between">
        <div
          className="font-display font-bold text-lg tracking-tight"
          style={{ color: "var(--amber)" }}
        >
          {locale.header.title}
        </div>

        <nav className="hidden md:flex items-center gap-1 text-sm font-body">
          {navItems.map(({ key, href }) => {
            const sectionId = key === "background" ? "background" : key;
            const isActive = activeSection === sectionId;
            return (
              <Link
                key={key}
                href={href}
                className="px-3 py-1.5 rounded-md transition-colors relative"
                style={{
                  color: isActive ? "var(--amber)" : undefined,
                }}
              >
                <span className={isActive ? "" : "text-muted-foreground hover:text-foreground transition-colors"}>
                  {locale.header.nav[key]}
                </span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                    style={{ backgroundColor: "var(--amber)" }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="md:hidden">
            <MobileNav
              locale={locale}
              modeToggle={<ModeToggle />}
              languageToggle={<LanguageToggle lang={lang} setLang={setLang} />}
            />
          </div>
          <div className="hidden md:flex items-center gap-2">
            <ModeToggle />
            <LanguageToggle lang={lang} setLang={setLang} />
          </div>
        </div>
      </div>
    </header>
  );
}
