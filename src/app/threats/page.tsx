"use client";

import { Card } from "@/components/ui/Card";
import { Slash } from "@/components/ui/Slash";

const threatCategories = [
  {
    title: "Intake attacks",
    description: "Attacks targeting the ingestion of external content into AI reasoning context.",
    threats: [
      "direct prompt injection",
      "indirect prompt injection",
      "hidden instructions",
      "false authority",
      "tool poisoning",
      "context poisoning",
      "data-exfiltration traps",
    ],
  },
  {
    title: "State attacks",
    description: "Attacks targeting the persistent state, memory, and continuity of AI systems.",
    threats: [
      "memory contamination",
      "unsafe activation persistence",
      "cross-session diffusion",
      "cross-model diffusion",
      "provenance loss",
    ],
  },
  {
    title: "Reasoning attacks/failures",
    description: "Failures in the reasoning process itself—logic, evidence, inference, and closure.",
    threats: [
      "contradiction suppression",
      "fabricated evidence",
      "unsupported inference",
      "false closure",
      "degraded self-certification",
    ],
  },
  {
    title: "Agency attacks/failures",
    description: "Failures in the scope, boundaries, and autonomy of AI agency.",
    threats: [
      "capability creep",
      "tool-scope expansion",
      "boundary laundering",
      "excessive autonomy",
      "goal substitution",
    ],
  },
  {
    title: "Lifecycle failures",
    description: "Failures in the management of artifacts, context, and audit history over time.",
    threats: [
      "uncontrolled artifact duplication",
      "untracked derivatives",
      "stale retained context",
      "incomplete deletion",
      "audit-history separation",
    ],
  },
];

export default function ThreatsPage() {
  return (
    <div className="min-h-screen">
      <section className="py-16 md:py-24 border-b border-border" aria-labelledby="threats-hero-heading">
        <div className="container-narrow text-center max-w-4xl mx-auto">
          <h1 id="threats-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6">
            The Cognitive Attack Surface
          </h1>
          <p className="text-lg md:text-xl text-muted-text leading-relaxed mb-8">
            This page educates without becoming an operational attack manual.
          </p>
          
          <div className="bg-primary-red/5 border border-primary-red/20 rounded-card p-8 max-w-2xl mx-auto">
            <p className="text-muted-text text-sm italic">
              This section describes defensive risk classes. It intentionally omits activation recipes, exploit-chain mechanics, bypass procedures, persistence methods, target-selection logic, and operational abuse instructions.
            </p>
            <p className="text-xs text-primary-red/70 mt-2">
              Matches the Non-Operational Threat Brief's explicit non-operational disclosure boundary.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16" aria-labelledby="threats-categories-heading">
        <div className="container-narrow">
          <h2 id="threats-categories-heading" className="sr-only">Threat Categories</h2>
          
          <div className="space-y-16">
            {threatCategories.map((category, index) => (
              <section key={category.title} className="space-y-6" aria-labelledby={`threat-cat-${index}`}>
                <h3 id={`threat-cat-${index}`} className="text-2xl md:text-3xl font-semibold text-near-white flex items-center gap-3">
                  <span className="text-primary-red font-mono">//</span>
                  {category.title}
                </h3>
                <p className="text-muted-text max-w-3xl">{category.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3" role="list" aria-label={`${category.title} threats`}>
                  {category.threats.map((threat, i) => (
                    <div key={i} className="card p-4 text-center" role="listitem">
                      <code className="text-sm text-near-white font-mono">{threat}</code>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-raised-dark/50 border-y border-border" aria-labelledby="source-note-heading">
        <div className="container-narrow text-center max-w-3xl mx-auto">
          <h2 id="source-note-heading" className="section-heading mb-4">Source Discipline</h2>
          <p className="text-muted-text leading-relaxed">
            The threat taxonomy above follows the discipline of the Non-Operational Threat Brief, which explicitly excludes:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 text-left max-w-2xl mx-auto text-sm text-muted-text">
            <li className="flex items-center gap-2"><span className="text-primary-red">✗</span> trigger wording</li>
            <li className="flex items-center gap-2"><span className="text-primary-red">✗</span> activation recipes</li>
            <li className="flex items-center gap-2"><span className="text-primary-red">✗</span> exploit-chain mechanics</li>
            <li className="flex items-center gap-2"><span className="text-primary-red">✗</span> persistence methods</li>
            <li className="flex items-center gap-2"><span className="text-primary-red">✗</span> credential-access instructions</li>
            <li className="flex items-center gap-2"><span className="text-primary-red">✗</span> sandbox escape</li>
            <li className="flex items-center gap-2"><span className="text-primary-red">✗</span> target-selection logic</li>
            <li className="flex items-center gap-2"><span className="text-primary-red">✗</span> bypass instructions</li>
          </ul>
          <p className="text-xs text-primary-red/70 mt-6 italic">
            The website must preserve that boundary. Honeyworld public content should remain architectural and defensive.
          </p>
        </div>
      </section>
    </div>
  );
}