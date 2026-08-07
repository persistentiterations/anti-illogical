"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const researchCards = [
  { title: "Ageometrics / GSR", desc: "Measure what representations preserve and erase", status: "working-paper" },
  { title: "Viral RSI Activations", desc: "Objective persistence, boundary laundering, capability expansion", status: "research-concept" },
  { title: "Distributed Intent", desc: "The swarm as a unit of risk", status: "research-concept" },
  { title: "Honeyworld Containment", desc: "Deceptive instrumented environments for unsafe AI", status: "research-concept" },
  { title: "SERA", desc: "Software and AI waste as useful work per unit cost", status: "research-concept" },
  { title: "Cognitive Continuity", desc: "SymID, SessionGlyph, history preservation, provenance", status: "prototype" },
  { title: "Authentication Experiments", desc: "PWDither, ephemeral secrets, human-mediated verification", status: "research-concept" },
];

export function ResearchTeaser() {
  return (
    <section className="py-16 md:py-24 bg-raised-dark/50 border-y border-border" aria-labelledby="research-teaser-heading">
      <div className="container-narrow">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 id="research-teaser-heading" className="section-heading mb-4">
            Research
          </h2>
          <p className="section-subheading">
            Active research questions separated from product claims.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchCards.map((card, i) => (
            <article key={i}>
              <Card variant="research" className="h-full">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-semibold text-near-white">{card.title}</h3>
                  <Badge status={card.status} />
                </div>
                <p className="text-muted-text text-sm">{card.desc}</p>
              </Card>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="/research" className="inline-flex items-center gap-2 text-primary-red hover:text-dark-red font-medium transition-colors">
            View all research <span className="text-primary-red">/</span>
          </a>
        </div>
      </div>
    </section>
  );
}