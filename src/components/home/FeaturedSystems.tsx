"use client";

import { LogoMark, Slash } from "@/components/ui/Slash";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { projects } from "@/data/projects";

const featuredProjects = [
  "guardian-intake",
  "exomcp",
  "anti-illogical-audit",
  "symid",
  "ageometrics",
  "honeyworld",
];

export function FeaturedSystems() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="featured-systems-heading">
      <div className="container-narrow">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 id="featured-systems-heading" className="section-heading mb-4">
            Featured Systems
          </h2>
          <p className="section-subheading">
            Six core projects forming the initial Anti-Illogical family. Each addresses a distinct defensive boundary.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((slug) => {
            const project = projects.find(p => p.slug === slug);
            if (!project) return null;

            return (
              <article key={project.slug} className="group">
                <Card variant="project" className="h-full flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-near-white mb-1">{project.name}</h3>
                      <p className="text-sm text-muted-text">{project.category}</p>
                    </div>
                    <Badge status={project.status} />
                  </div>
                  <p className="text-muted-text text-sm mb-4 flex-1">{project.summary}</p>
                  <a
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-red hover:text-dark-red transition-colors duration-200 group-hover:gap-2"
                  >
                    View project <Slash size="sm" />
                  </a>
                </Card>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}