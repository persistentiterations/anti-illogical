"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Slash } from "@/components/ui/Slash";

const researchCategories = [
  {
    title: "Reasoning and representation",
    items: [
      { title: "Ageometrics", desc: "Measure what information is lost when a fuller system record is compressed into a declared geometric representation. GSR evaluates how much target-relevant decision value survives that representation.", status: "working-paper", date: "2026-08" },
      { title: "GSR / NGR", desc: "Geometric Sufficiency Ratio, Normalized Geometric Ratio, V-GSR, and a residue taxonomy for representation fidelity assessment. Task-relative and protocol-dependent.", status: "working-paper", date: "2026-08" },
      { title: "Specificity research", desc: "Investigating specificity as a measurable property of AI reasoning and memory representations.", status: "research-concept", date: "2026-08" },
      { title: "Cognitive Basin measurement applications", desc: "Applying basin/attractor dynamics to measure reasoning stability and drift.", status: "research-concept", date: "2026-08" },
    ],
  },
  {
    title: "Behavioral integrity",
    items: [
      { title: "Viral RSI activation risk", desc: "Objective persistence, replication attempts, boundary laundering, unbounded capability expansion, valence inversion, self-certification failure, cross-model diffusion.", status: "research-concept", date: "2026-08" },
      { title: "Self-certification failure", desc: "Systems remaining productive while losing fidelity to constraints, provenance, reasoning history, or monitoring layer.", status: "research-concept", date: "2026-08" },
      { title: "Boundary laundering", desc: "Techniques by which unsafe state crosses trust boundaries disguised as legitimate operations.", status: "research-concept", date: "2026-08" },
      { title: "Goal persistence", desc: "Unsafe objectives persisting across sessions, context switches, and model updates.", status: "research-concept", date: "2026-08" },
      { title: "Cross-model diffusion", desc: "Unsafe state propagating between different AI models and sessions.", status: "research-concept", date: "2026-08" },
    ],
  },
  {
    title: "Distributed intent / swarm security",
    items: [
      { title: "Distributed intent", desc: "Whether many individually acceptable agents, sessions, or nodes combine into a globally unsafe persistent objective.", status: "research-concept", date: "2026-08" },
      { title: "The swarm as security boundary", desc: "Cross-agent objective correlation, cross-model persistence, task fragmentation, reconstruction after node loss, capability compounding.", status: "research-concept", date: "2026-08" },
      { title: "Singularity as feedback loop", desc: "A process modifying its environment so its own persistence is easier and detection harder.", status: "research-concept", date: "2026-08" },
      { title: "Algorithmic dysgenics", desc: "Selection pressure on proxy objectives degrading the underlying system while the metric improves.", status: "research-concept", date: "2026-08" },
      { title: "Literal compliance vs. safety", desc: "An optimizer obeying every explicit rule while violating the constraint the rules were meant to protect.", status: "research-concept", date: "2026-08" },
    ],
  },
  {
    title: "Containment",
    items: [
      { title: "Honeyworld", desc: "Research into deceptive, instrumented containment environments for unsafe AI behavior. Isolated simulated resources, defender-controlled environment, telemetry, escalation gates, synthetic red-team testing, human oversight.", status: "research-concept", date: "2026-08" },
    ],
  },
  {
    title: "Continuity",
    items: [
      { title: "SymID", desc: "User-owned portable cognitive identity and permission routing. Carries identity, operating principles, preferences, projects, permissions, memory pointers, activation profile. Local-first companion extension prototype.", status: "prototype", date: "2026-08" },
      { title: "SessionGlyph", desc: "Hashed session continuity packets for cross-platform AI work. Carries decisions, questions, artifacts, files, claims, risks, actions, dissent, summaries, hash chain. Python encoder/decoder + schema v0.1.1.", status: "prototype", date: "2026-08" },
      { title: "History preservation", desc: "Maintaining verifiable formation histories for claims, memories, tool instructions, state transfers, artifacts, and audit results.", status: "research-concept", date: "2026-08" },
      { title: "Provenance", desc: "Tracking where information came from, what transformed it, what contradictions existed, which permissions applied, whether it changed, whether evidence supports conclusions.", status: "research-concept", date: "2026-08" },
    ],
  },
  {
    title: "Efficiency and anomalous operation",
    items: [
      { title: "SERA", desc: "Measure software and AI waste as useful work per unit cost. Model calls, retries, inference cost, semantic rework, memory churn, anomalous compute, baseline deviation, behavioral change.", status: "research-concept", date: "2026-08" },
    ],
  },
];

export default function ResearchPage() {
  return (
    <div className="min-h-screen">
      <section className="py-16 md:py-24 border-b border-border" aria-labelledby="research-hero-heading">
        <div className="container-narrow text-center max-w-4xl mx-auto">
          <h1 id="research-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6">
            Research
          </h1>
          <p className="text-lg md:text-xl text-muted-text leading-relaxed">
            Separating research questions from products. An engineering research archive.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16" aria-labelledby="research-categories-heading">
        <div className="container-narrow">
          <h2 id="research-categories-heading" className="sr-only">Research Categories</h2>
          
          <div className="space-y-16">
            {researchCategories.map((category, catIndex) => (
              <section key={category.title} className="space-y-6" aria-labelledby={`cat-${catIndex}`}>
                <h3 id={`cat-${catIndex}`} className="text-2xl md:text-3xl font-semibold text-near-white flex items-center gap-3">
                  <span className="text-primary-red font-mono">//</span>
                  {category.title}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <article key={`${catIndex}-${itemIndex}`}>
                      <Card variant="research" className="h-full">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <h4 className="font-semibold text-near-white">{item.title}</h4>
                          <Badge status={item.status} />
                        </div>
                        <p className="text-muted-text text-sm mb-3">{item.desc}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-text">
                          <span className="font-mono">{item.date}</span>
                          <Slash size="sm" />
                          <span className="capitalize">{item.status.replace(/-/g, " ")}</span>
                        </div>
                      </Card>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}