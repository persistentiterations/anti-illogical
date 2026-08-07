"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Slash } from "@/components/ui/Slash";
import { evidence, EvidenceRecord, getAllEvidenceStatuses } from "@/data/evidence";
import { projects } from "@/data/projects";
import { useState } from "react";
import Link from "next/link";

const evidenceStatusLabels: Record<string, string> = {
  verified: "VERIFIED",
  partial: "PARTIAL",
  prototype: "PROTOTYPE",
  "local-only": "LOCAL ONLY",
  specification: "SPECIFICATION",
  architecture: "ARCHITECTURE",
  "working-paper": "WORKING PAPER",
  "research-concept": "RESEARCH CONCEPT",
  research: "RESEARCH",
  "not-tested": "NOT YET TESTED",
  superseded: "SUPERSEDED",
};

export default function EvidencePage() {
  const [filter, setFilter] = useState<string>("ALL");
  
  const filteredEvidence = filter === "ALL" 
    ? evidence 
    : evidence.filter(e => e.status === filter);

  const statuses = ["ALL", ...getAllEvidenceStatuses()];

  return (
    <div className="min-h-screen">
      <section className="py-16 md:py-24 border-b border-border" aria-labelledby="evidence-hero-heading">
        <div className="container-narrow text-center max-w-4xl mx-auto">
          <h1 id="evidence-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6">
            Evidence before adjectives.
          </h1>
          <p className="text-lg md:text-xl text-muted-text leading-relaxed mb-8">
            Security language is cheap. Verification boundaries are not.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16" aria-labelledby="evidence-filter-heading">
        <div className="container-narrow">
          <div className="flex flex-wrap gap-2 md:gap-3 justify-center mb-10" role="group" aria-label="Filter evidence by status">
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === status
                    ? "bg-primary-red text-near-white shadow-[0_0_20px_rgba(226,59,59,0.3)]"
                    : "bg-raised-dark text-muted-text border border-border hover:border-primary-red/50 hover:text-near-white"
                }`}
                aria-pressed={filter === status}
              >
                {status === "ALL" ? "ALL" : evidenceStatusLabels[status] || status.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="space-y-6" role="list" aria-label="Evidence records">
            {filteredEvidence.map((record) => (
              <article key={record.id} className="card" role="listitem">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-near-white mb-1">{record.capability}</h3>
                        <p className="text-sm text-muted-text">{projects.find(p => p.slug === record.project)?.name || record.project}</p>
                      </div>
                      <Badge status={record.status}>{evidenceStatusLabels[record.status] || record.status.toUpperCase()}</Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm">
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
                      {record.environment && (
                        <div className="bg-background p-3 border border-border rounded">
                          <span className="text-primary-red/60 font-mono">Environment: </span>
                          <span className="text-muted-text">{record.environment}</span>
                        </div>
                      )}
                      {record.commit && (
                        <div className="bg-background p-3 border border-border rounded md:col-span-2">
                          <span className="text-primary-red/60 font-mono">Commit: </span>
                          <span className="text-muted-text font-mono">{record.commit}</span>
                        </div>
                      )}
                      {record.sha256 && (
                        <div className="bg-background p-3 border border-border rounded md:col-span-2">
                          <span className="text-primary-red/60 font-mono">SHA256: </span>
                          <span className="text-muted-text font-mono text-xs">{record.sha256}</span>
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
                  </div>
                </div>

                <div className="p-4 bg-primary-red/5 border border-primary-red/20 rounded-lg border-t-4 border-primary-red">
                  <h4 className="font-medium text-primary-red mb-2 flex items-center gap-2">
                    <span>//</span>
                    Verification Boundary — What This Result Does Not Establish
                  </h4>
                  <p className="text-muted-text text-sm">{record.verificationBoundary}</p>
                </div>
              </article>
            ))}

            {filteredEvidence.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-text">No evidence records match the current filter.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-raised-dark/50 border-y border-border" aria-labelledby="evidence-principles-heading">
        <div className="container-narrow text-center max-w-3xl mx-auto">
          <h2 id="evidence-principles-heading" className="section-heading mb-6">Status Vocabulary</h2>
          <p className="text-muted-text mb-10">
            Every evidence record uses precise status language.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {[
              { status: "VERIFIED", desc: "Evidence directly supports the specific claim", color: "evidence-green" },
              { status: "PARTIAL", desc: "Some components demonstrated; full claim unsupported", color: "neutral-blue" },
              { status: "PROTOTYPE", desc: "Working implementation exists but production capability not established", color: "neutral-blue" },
              { status: "LOCAL ONLY", desc: "Demonstrated locally; deployment not established", color: "caution-amber" },
              { status: "SPECIFICATION", desc: "Design exists without implementation evidence", color: "primary-red" },
              { status: "RESEARCH", desc: "Hypothesis, framework, or study", color: "primary-red" },
              { status: "NOT YET TESTED", desc: "No evidence gathered for this claim", color: "muted-text" },
              { status: "SUPERSEDED", desc: "Replaced by newer evidence or approach", color: "muted-text" },
            ].map((item) => (
              <div key={item.status} className="p-4 bg-background border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-${item.color} font-mono font-bold`}>{item.status}</span>
                </div>
                <p className="text-sm text-muted-text">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-primary-red/5 border border-primary-red/20 rounded-lg">
            <h3 className="font-semibold text-primary-red mb-3">Language policy</h3>
            <p className="text-muted-text text-sm mb-3">
              Generic marketing terms do not appear on this site:
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <span className="bg-background px-3 py-1 border border-border rounded font-mono">"secure"</span>
              <span className="bg-background px-3 py-1 border border-border rounded font-mono">"military-grade"</span>
              <span className="bg-background px-3 py-1 border border-border rounded font-mono">"unhackable"</span>
              <span className="bg-background px-3 py-1 border border-border rounded font-mono">"guaranteed"</span>
            </div>
            <p className="text-xs text-primary-red/70 mt-3 italic">
              Claims are bounded by the evidence and verification boundary stated for each result.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}