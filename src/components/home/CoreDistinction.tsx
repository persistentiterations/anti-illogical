"use client";

import { Slash } from "@/components/ui/Slash";
import Link from "next/link";

export function CoreDistinction() {
  return (
    <section className="py-16 md:py-24 bg-raised-dark/50 border-y border-border" aria-labelledby="core-distinction-heading">
      <div className="container-narrow">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 id="core-distinction-heading" className="section-heading mb-4">
              The AI should never directly trust raw intake.
            </h2>
            <p className="section-subheading">
              Raw external artifacts should first become governed evidence.
            </p>
          </div>

          <div className="space-y-4 mb-12 md:mb-16" role="list" aria-label="Intake pipeline stages">
            {[
              "RAW INTAKE",
              "QUARANTINE",
              "ANALYSIS",
              "PROVENANCE",
              "RECEPTOR EVENT",
              "POLICY / GUARD",
              "MODEL-VISIBLE REPRESENTATION",
            ].map((stage, index) => (
              <div key={stage} className="flex items-center justify-center gap-4 md:gap-6 p-4 bg-background border border-border rounded-lg relative">
                <span className="text-sm font-mono text-primary-red text-center min-w-[180px]">{stage}</span>
                {index < 6 && (
                  <Slash size="lg" className="mx-2 rotate-90" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <p className="text-muted-text text-center mb-8 max-w-2xl mx-auto">
            Guardian defines this six-zone intake architecture and treats the ReceptorEvent as governed evidence rather than truth, permission, or memory.
          </p>

          <div className="text-center">
            <Link 
              href="/projects/guardian-intake" 
              className="inline-flex items-center justify-center px-4 py-2 text-base gap-2 font-medium rounded-lg bg-raised-dark text-near-white border border-border hover:border-primary-red/50 hover:bg-raised-dark/80 transition-all duration-200 focus-visible-ring"
            >
              Explore Guardian
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}