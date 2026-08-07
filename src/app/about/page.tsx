"use client";

import { Card } from "@/components/ui/Card";
import { Slash } from "@/components/ui/Slash";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="py-16 md:py-24 border-b border-border" aria-labelledby="about-hero-heading">
        <div className="container-narrow text-center max-w-4xl mx-auto">
          <h1 id="about-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6">
            About
          </h1>
          <p className="text-2xl md:text-3xl font-semibold tracking-tight text-near-white mb-6">
            AI security cannot stop at the network boundary.
          </p>
          <p className="text-lg md:text-xl text-muted-text leading-relaxed max-w-3xl mx-auto">
            Anti-Illogical is a developing umbrella for research and engineering centered on reasoning integrity, cognitive attack surfaces, trustworthy intake, continuity, provenance, behavioral monitoring, external verification, and containment.
          </p>
          <p className="text-sm text-primary-red/80 mt-4 font-mono">
            A BonAcqui LLC company
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20" aria-labelledby="focus-heading">
        <div className="container-narrow">
          <h2 id="focus-heading" className="section-heading text-center mb-10">Focus Areas</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "reasoning integrity",
              "cognitive attack surfaces",
              "trustworthy intake",
              "continuity",
              "provenance",
              "behavioral monitoring",
              "external verification",
              "containment",
            ].map((area, i) => (
              <Card key={i} variant="default" className="text-center">
                <span className="text-primary-red font-mono text-2xl mb-3 block">//</span>
                <h3 className="font-semibold text-near-white">{area}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-raised-dark/50 border-y border-border" aria-labelledby="how-we-work-heading">
        <div className="container-narrow max-w-3xl mx-auto">
          <h2 id="how-we-work-heading" className="section-heading text-center mb-10">How We Work</h2>
          
          <ol className="space-y-6" role="list">
            {[
              "Preserve provenance.",
              "Separate evidence from interpretation.",
              "Keep contradictions visible.",
              "Distinguish prototype from production.",
              "Test boundaries, not only happy paths.",
              "Prefer external verification over self-certification.",
              "Fail closed where consequential action is involved.",
            ].map((principle, i) => (
              <li key={i} className="flex gap-4 p-4 bg-background border border-border rounded-lg">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-red/10 border border-primary-red/30 flex items-center justify-center font-mono font-bold text-primary-red text-sm">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-near-white">{principle}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-20" aria-labelledby="contact-heading">
        <div className="container-narrow text-center max-w-2xl mx-auto">
          <h2 id="contact-heading" className="section-heading mb-6">Contact</h2>
          <p className="text-muted-text mb-8">
            Anti-Illogical is a developing research program. For inquiries about collaboration, research, or early access:
          </p>
          <Link 
            href="mailto:contact@anti-illogical.com" 
            className="inline-flex items-center justify-center px-4 py-2 text-base gap-2 font-medium rounded-lg bg-raised-dark text-near-white border border-border hover:border-primary-red/50 hover:bg-raised-dark/80 transition-all duration-200 focus-visible-ring"
          >
            contact@anti-illogical.com
          </Link>
        </div>
      </section>
    </div>
  );
}