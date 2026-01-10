"use client";

import Image from "next/image";
import Link from "next/link";
import VideoPlayer from "./VideoPlayer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProjectsSectionProps {
  locale: any;
}

export default function ProjectsSection({ locale }: ProjectsSectionProps) {
  return (
    <div id="projects">
      <h2 className="text-3xl font-bold mb-8">{locale.projects.title}</h2>
      <div className="space-y-12">
        {locale.projects.projectsList.map((project: any, idx: number) => {
          if (project.subProjects) {
            return (
              <Card key={idx} className="flex flex-col h-full">
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {project.subProjects.map((sub: any, subIdx: number) => (
                      <Card key={subIdx} className="p-4">
                        <h4 className="font-semibold mb-2">{sub.title}</h4>
                        <div className="mb-2">
                          {sub.videoId ? (
                            <VideoPlayer
                              videoId={sub.videoId}
                              thumbnailUrl={sub.thumbnailUrl}
                              alt={sub.imageAlt}
                              locale={locale}
                            />
                          ) : sub.imageUrl ? (
                            <Image
                              src={sub.imageUrl}
                              alt={sub.imageAlt}
                              width={400}
                              height={225}
                              className="rounded w-full object-cover"
                            />
                          ) : null}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {sub.description}
                          {sub.linkText && (
                            <>
                              <br />
                              <a
                                href="https://blogs.sw.siemens.com/nx-design/nx-tips-and-tricks-select-similar-faces/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline hover:text-foreground"
                              >
                                {sub.linkText}
                              </a>
                            </>
                          )}
                        </p>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          } else {
            return (
              <Card key={idx} className="overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/2 relative min-h-[300px] md:min-h-full">
                    <Image
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="md:w-1/2 flex flex-col justify-center p-6 md:p-8">
                    <div className="space-y-2 mb-4">
                      <h3 className="text-2xl font-semibold tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {project.category}
                      </p>
                    </div>
                    <p className="mb-6 text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    <div>
                      <Button variant="outline" asChild>
                        <Link
                          href={
                            project.title === "Random Roster"
                              ? "https://randomroster.com"
                              : "https://www.youtube.com/@Joshmakes"
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.buttonText}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          }
        })}
      </div>
    </div>
  );
}