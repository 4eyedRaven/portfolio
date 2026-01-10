"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface SkillsSectionProps {
  locale: any;
}

export default function SkillsSection({ locale }: SkillsSectionProps) {
  return (
    <div id="skills">
      <h2 className="text-3xl font-bold mb-8">{locale.skills.title}</h2>
      <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(locale.skills.categories).map(([key, cat]: [string, any]) => (
          <Card key={key} className="p-6 h-full border-none shadow-none bg-transparent">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              {cat.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill: string, i: number) => (
                <Badge key={i} variant="secondary" className="px-3 py-1 text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
      <div className="lg:hidden space-y-6">
        {Object.entries(locale.skills.categories).map(([key, cat]: [string, any]) => (
          <div key={key}>
            <h3 className="text-xl font-semibold mb-2">{cat.label}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill: string, i: number) => (
                <Badge key={i} variant="secondary" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}