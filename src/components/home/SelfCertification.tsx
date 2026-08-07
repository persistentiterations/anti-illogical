"use client";

import { Slash } from "@/components/ui/Slash";
import Link from "next/link";

export function SelfCertification() {
  return (
    <section className="py-16 md:py-24 bg-background border-y border-border" aria-labelledby="self-cert-heading">
      <div className="container-narrow">
        <div className="max-w-4xl mx-auto text-center">
          <h2 id="self-cert-heading" className="section-heading mb-4">
            A system can remain productive after it is no longer safe to self-certify.
          </h2>
          <p className="section-subheading mb-10">
            High-quality output is not proof that constraints, context, memory, provenance, objectives, or self-monitoring remain intact.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 text-left max-w-2xl mx-auto">
            {[
              "constraints remain intact",
              "context remains trustworthy",
              "memory remains uncontaminated",
              "provenance is intact",
              "objectives have not shifted",
              "self-monitoring remains reliable",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-muted-text p-3 bg-raised-dark/50 border border-border rounded-lg">
                <span className="text-primary-red font-mono">✗</span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <p className="text-muted-text text-sm italic mb-8">
            Threat framing from activation-level behavioral research.
          </p>

          <Link 
            href="/threats" 
            className="inline-flex items-center justify-center px-4 py-2 text-base gap-2 font-medium rounded-lg bg-raised-dark text-near-white border border-border hover:border-primary-red/50 hover:bg-raised-dark/80 transition-all duration-200 focus-visible-ring"
          >
            Explore Behavioral Integrity
          </Link>
        </div>
      </div>
    </section>
  );
}