"use client";

import { Slash } from "@/components/ui/Slash";
import Link from "next/link";

export function EvidencePhilosophy() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="evidence-heading">
      <div className="container-narrow">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 id="evidence-heading" className="section-heading mb-4">
            Proof should have edges.
          </h2>
          <p className="section-subheading">
            Anti-Illogical should publish not merely "PASS," but the full verification boundary.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 max-w-3xl mx-auto text-left">
          {[
            "what was tested",
            "what was not tested",
            "which artifact was tested",
            "which version",
            "which environment",
            "what evidence supports the result",
            "what assumptions remain",
            "what boundary the result does not cross",
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-muted-text p-3 bg-raised-dark border border-border rounded-lg">
              <span className="text-evidence-green font-mono">✓</span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link 
            href="/evidence" 
            className="inline-flex items-center justify-center px-4 py-2 text-base gap-2 font-medium rounded-lg bg-raised-dark text-near-white border border-border hover:border-primary-red/50 hover:bg-raised-dark/80 transition-all duration-200 focus-visible-ring"
          >
            View the Evidence Model
          </Link>
        </div>
      </div>
    </section>
  );
}