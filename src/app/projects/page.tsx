"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { projects, ProjectStatus, getAllStatuses } from "@/data/projects";
import { Slash } from "@/components/ui/Slash";

const statusOrder: ProjectStatus[] = [
  "implemented",
  "prototype",
  "experimental",
  "architecture",
  "specification",
  "working-paper",
  "research-concept",
  "emerging",
  "superseded",
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectStatus | "ALL">("ALL");
  
  const filteredProjects = filter === "ALL" 
    ? projects 
    : projects.filter(p => p.status === filter);

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    return statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status);
  });

  const statuses = ["ALL", ...getAllStatuses()] as const;

  return (
    <div className="min-h-screen">
      <section className="py-16 md:py-24 border-b border-border" aria-labelledby="projects-hero-heading">
        <div className="container-narrow text-center max-w-4xl mx-auto">
          <h1 id="projects-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6">
            Projects
          </h1>
          <p className="text-lg md:text-xl text-muted-text leading-relaxed">
            One problem. Multiple defensive boundaries.
          </p>
          <Link href="/articles" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-red hover:text-dark-red transition-colors mt-6">
            Grounded in the essay library <Slash size="sm" />
          </Link>
        </div>
      </section>

      <section className="border-b border-border" aria-labelledby="migration-check-card-heading">
        <div className="container-narrow py-10 md:py-12">
          <Link href="/migration-check" className="block group">
            <Card variant="project" className="h-full">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-1">
                  <p className="text-xs font-mono tracking-wide text-primary-red mb-2">TOOL · JANUARY 14, 2027</p>
                  <h2 id="migration-check-card-heading" className="text-xl md:text-2xl font-semibold text-near-white group-hover:text-primary-red transition-colors">
                    Model Retirement Migration Check
                  </h2>
                  <p className="text-muted-text text-sm md:text-base mt-2 max-w-3xl">
                    Compare a prompt set on a retiring model and its replacement. The receipt reports output diffs, JSON and format breaks, refusal and length shifts, and per-case cost and latency. Every flag carries what that run proves.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-red group-hover:gap-2 transition-all shrink-0">
                  Open the check <Slash size="sm" />
                </span>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      <section className="py-12 md:py-16" aria-labelledby="projects-filter-heading">
        <div className="container-narrow">
          <div className="flex flex-wrap gap-2 md:gap-3 justify-center mb-12" role="group" aria-label="Filter projects by maturity status">
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status as ProjectStatus | "ALL")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === status
                    ? "bg-primary-red text-near-white shadow-[0_0_20px_rgba(226,59,59,0.3)]"
                    : "bg-raised-dark text-muted-text border border-border hover:border-primary-red/50 hover:text-near-white"
                }`}
                aria-pressed={filter === status}
              >
                {status === "ALL" ? "ALL" : status.toUpperCase().replace(/-/g, " ")}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list" aria-label="Projects">
            {sortedProjects.map((project) => (
              <article key={project.slug} className="group" role="listitem">
                <Link href={`/projects/${project.slug}`} className="block h-full">
                  <Card variant="project" className="h-full flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-near-white mb-1 group-hover:text-primary-red transition-colors">{project.name}</h3>
                        <p className="text-sm text-muted-text">{project.category}</p>
                      </div>
                      <Badge status={project.status} />
                    </div>
                    <p className="text-muted-text text-sm mb-4 flex-1">{project.summary}</p>
                    <div className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-red hover:text-dark-red transition-colors group-hover:gap-2">
                      View details <Slash size="sm" />
                    </div>
                  </Card>
                </Link>
              </article>
            ))}
            
            {sortedProjects.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-text">No projects match the current filter.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}