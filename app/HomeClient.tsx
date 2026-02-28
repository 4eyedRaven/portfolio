"use client";

import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import BackgroundSection from "@/components/BackgroundSection";
import WorkSection from "@/components/WorkSection";
import SkillsSection from "@/components/SkillsSection";
import VolunteerSection from "@/components/VolunteerSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { getLocale } from "@/lib/useLocale";

export default function HomeClient({ initialLang }: { initialLang: string }) {
  const [lang, setLang] = useState(initialLang);
  const locale = getLocale(lang);

  return (
    <div className="min-h-screen bg-background">
      <Header locale={locale} lang={lang} setLang={setLang} />
      <main>
        {/* Hero — full viewport */}
        <div className="container max-w-5xl mx-auto px-4">
          <HeroSection locale={locale} />
        </div>

        {/* Section divider */}
        <div className="w-full h-px" style={{ backgroundColor: "var(--amber-border)" }} />

        {/* Work */}
        <section className="py-20 md:py-28">
          <WorkSection locale={locale} />
        </section>

        <div className="w-full h-px" style={{ backgroundColor: "var(--amber-border)" }} />

        {/* Experience & Education */}
        <section className="py-20 md:py-28 bg-muted/20">
          <BackgroundSection locale={locale} />
        </section>

        <div className="w-full h-px" style={{ backgroundColor: "var(--amber-border)" }} />

        {/* Skills */}
        <section className="py-20 md:py-28">
          <SkillsSection locale={locale} />
        </section>

        <div className="w-full h-px" style={{ backgroundColor: "var(--amber-border)" }} />

        {/* Volunteer */}
        <section className="py-20 md:py-28 bg-muted/20">
          <div className="container max-w-5xl mx-auto">
            <VolunteerSection locale={locale} />
          </div>
        </section>

        <div className="w-full h-px" style={{ backgroundColor: "var(--amber-border)" }} />

        {/* Contact */}
        <section className="py-20 md:py-28">
          <div className="container max-w-5xl mx-auto">
            <ContactSection locale={locale} />
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
