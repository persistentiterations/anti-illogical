"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Slash } from "@/components/ui/Slash";
import { Project, projects } from "@/data/projects";
import { EvidenceRecord } from "@/data/evidence";
import Link from "next/link";

interface ProjectDetailProps {
  project: Project;
  evidence: EvidenceRecord[];
}

export function ProjectDetail({ project, evidence }: ProjectDetailProps) {
  const statusLabels: Record<string, string> = {
    implemented: "IMPLEMENTED",
    prototype: "PROTOTYPE",
    experimental: "EXPERIMENTAL",
    architecture: "ARCHITECTURE",
    specification: "SPECIFICATION",
    "working-paper": "WORKING PAPER",
    "research-concept": "RESEARCH CONCEPT",
    emerging: "EMERGING",
    superseded: "SUPERSEDED",
  };

  const evidenceStatusLabels: Record<string, string> = {
    verified: "VERIFIED",
    partial: "PARTIAL",
    prototype: "PROTOTYPE",
    "local-only": "LOCAL ONLY",
    specification: "SPECIFICATION",
    research: "RESEARCH",
    "not-tested": "NOT YET TESTED",
    superseded: "SUPERSEDED",
  };

  return (
    <div className="min-h-screen">
      <section className="py-12 md:py-16 border-b border-border" aria-labelledby="project-name">
        <div className="container-narrow">
          <nav className="flex items-center gap-2 text-sm text-muted-text mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-near-white transition-colors">Home</Link>
            <Slash size="sm" />
            <Link href="/projects" className="hover:text-near-white transition-colors">Projects</Link>
            <Slash size="sm" />
            <span className="text-near-white" aria-current="page">{project.name}</span>
          </nav>

          <header>
            <h1 id="project-name" className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-4">{project.name}</h1>
            <p className="text-lg md:text-xl text-muted-text mb-6 max-w-3xl">{project.summary}</p>
            
            <div className="flex flex-wrap items-center gap-3">
              <Badge status={project.status}>{statusLabels[project.status] || project.status.toUpperCase()}</Badge>
              <span className="text-sm text-muted-text bg-raised-dark px-3 py-1 rounded-full border border-border">{project.category}</span>
            </div>
          </header>
        </div>
      </section>

      <section className="py-12 md:py-16" aria-labelledby="problem-heading">
        <div className="container-narrow max-w-4xl">
          <h2 id="problem-heading" className="section-heading mb-6">The Problem</h2>
          <div className="prose prose-invert max-w-none text-muted-text leading-relaxed">
            <p>{project.problem}</p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-raised-dark/50 border-y border-border" aria-labelledby="approach-heading">
        <div className="container-narrow max-w-4xl">
          <h2 id="approach-heading" className="section-heading mb-6">The Approach</h2>
          <div className="prose prose-invert max-w-none text-muted-text leading-relaxed">
            <p>{project.approach}</p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16" aria-labelledby="exists-heading">
        <div className="container-narrow max-w-4xl">
          <h2 id="exists-heading" className="section-heading mb-6">What Exists Today</h2>
          <ul className="space-y-3 text-muted-text" role="list">
            {project.currentEvidence.map((item, i) => (
              <li key={i} className="flex items-start gap-3 p-3 bg-raised-dark border border-border rounded-lg">
                <span className="text-evidence-green font-mono text-lg">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background border-y border-border" aria-labelledby="limitations-heading">
        <div className="container-narrow max-w-4xl">
          <h2 id="limitations-heading" className="section-heading mb-6 flex items-center gap-2">
            <span className="text-primary-red">//</span>
            What It Does Not Prove
          </h2>
          <p className="text-muted-text mb-4">Mandatory transparency about verification boundaries.</p>
          <ul className="space-y-3" role="list">
            {project.limitations.map((item, i) => (
              <li key={i} className="flex items-start gap-3 p-3 bg-raised-dark border border-border rounded-lg">
                <span className="text-primary-red font-mono text-lg">✗</span>
                <span className="text-muted-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {evidence.length > 0 && (
        <section className="py-12 md:py-16" aria-labelledby="evidence-heading">
          <div className="container-narrow max-w-4xl">
            <h2 id="evidence-heading" className="section-heading mb-6">Evidence</h2>
            <div className="space-y-4" role="list">
              {evidence.map((record) => (
                <article key={record.id} className="card" role="listitem">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-semibold text-near-white">{record.capability}</h3>
                      <p className="text-sm text-muted-text">{record.project}</p>
                    </div>
                    <Badge status={record.status}>{evidenceStatusLabels[record.status] || record.status.toUpperCase()}</Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
                    {record.artifact && (
                      <div className="bg-background p-3 border border-border rounded">
                        <span className="text-primary-red/60 font-mono">Artifact: </span>
                        <span className="text-muted-text">{record.artifact}</span>
                      </div>
                    )}
                    {record.version && (
                      <div className="bg-background p-3 border border-border rounded">
                        <span className="text-primary-red/60 font-mono">Version: </span>
                        <span className="text-muted-text">{record.version}</span>
                      </div>
                    )}
                    {record.commit && (
                      <div className="bg-background p-3 border border-border rounded">
                        <span className="text-primary-red/60 font-mono">Commit: </span>
                        <span className="text-muted-text font-mono">{record.commit}</span>
                      </div>
                    )}
                    {record.sha256 && (
                      <div className="bg-background p-3 border border-border rounded">
                        <span className="text-primary-red/60 font-mono">SHA256: </span>
                        <span className="text-muted-text font-mono text-xs">{record.sha256}</span>
                      </div>
                    )}
                    {record.environment && (
                      <div className="bg-background p-3 border border-border rounded">
                        <span className="text-primary-red/60 font-mono">Environment: </span>
                        <span className="text-muted-text">{record.environment}</span>
                      </div>
                    )}
                    {record.date && (
                      <div className="bg-background p-3 border border-border rounded">
                        <span className="text-primary-red/60 font-mono">Date: </span>
                        <span className="text-muted-text">{record.date}</span>
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium text-near-white mb-2">Result:</h4>
                    <p className="text-muted-text">{record.result}</p>
                  </div>

                  <div className="p-4 bg-primary-red/5 border border-primary-red/20 rounded-lg">
                    <h4 className="font-medium text-primary-red mb-2 flex items-center gap-2">
                      <span>//</span>
                      Verification Boundary
                    </h4>
                    <p className="text-muted-text text-sm">{record.verificationBoundary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-12 md:py-16 bg-raised-dark/50 border-y border-border" aria-labelledby="related-heading">
        <div className="container-narrow max-w-4xl">
          <h2 id="related-heading" className="section-heading mb-6">Related Projects</h2>
          <div className="flex flex-wrap gap-3">
            {project.relatedProjects.map((slug) => {
              const related = projects.find(p => p.slug === slug);
              return related ? (
                <Link key={slug} href={`/projects/${slug}`} className="px-4 py-2 bg-background border border-border rounded-lg text-sm text-muted-text hover:border-primary-red/50 hover:text-near-white transition-colors">
                  {related.name}
                </Link>
              ) : null;
            })}
          </div>
        </div>
      </section>

      {project.sourceArtifacts.length > 0 && (
        <section className="py-12 md:py-16" aria-labelledby="artifacts-heading">
          <div className="container-narrow max-w-4xl">
            <h2 id="artifacts-heading" className="section-heading mb-6">Source Artifacts</h2>
            <ul className="space-y-2 text-muted-text" role="list">
              {project.sourceArtifacts.map((artifact, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <span className="text-primary-red/60 font-mono">📄</span>
                  {artifact}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="py-12 md:py-16 border-t border-border" aria-labelledby="nav-heading">
        <div className="container-narrow max-w-4xl">
          <nav className="flex flex-col md:flex-row items-center justify-between gap-4" aria-label="Project navigation">
            <Link href="/projects" className="inline-flex items-center gap-2 text-primary-red hover:text-dark-red font-medium transition-colors">
              <Slash size="sm" rotate={90} />
              All Projects
            </Link>
            <Link href="/stack" className="inline-flex items-center gap-2 text-primary-red hover:text-dark-red font-medium transition-colors">
              View in Stack <Slash size="sm" />
            </Link>
          </nav>
        </div>
      </section>
    </div>
  );
}