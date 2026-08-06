"use client";

import { Slash } from "@/components/ui/Slash";

const stages = [
  { label: "OBSERVE", desc: "See the state of the system and its behavior" },
  { label: "GOVERN", desc: "Control what information enters reasoning and memory" },
  { label: "VERIFY", desc: "Test claims, representations, reasoning paths, and evidence" },
  { label: "DETECT", desc: "Identify drift, contradiction, manipulation, false closure" },
  { label: "AUTHENTICATE", desc: "Preserve identity, provenance, continuity, permissions" },
  { label: "CONTAIN", desc: "Stop unsafe state from propagating to trusted systems" },
  { label: "PROVE", desc: "Produce evidence showing what happened and where verification ends" },
];

export function DefenseStrip() {
  return (
    <section className="py-16 md:py-20 bg-raised-dark/50 border-y border-border" aria-labelledby="defense-strip-heading">
      <div className="container-narrow">
        <h2 id="defense-strip-heading" className="sr-only">Seven-stage defense model</h2>
        
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-0 overflow-x-auto pb-4 md:pb-0 -mx-4 md:mx-0 px-4 md:px-0">
          {stages.map((stage, index) => (
            <div key={stage.label} className="flex flex-col items-center min-w-[140px] px-4 md:px-6 relative">
              <div className="text-center mb-2">
                <span className="text-lg md:text-xl font-semibold text-near-white whitespace-nowrap">{stage.label}</span>
              </div>
              {index < stages.length - 1 && (
                <Slash size="xl" className="mx-2 md:mx-4 rotate-90 md:rotate-0" aria-hidden="true" />
              )}
              <p className="text-xs md:text-sm text-muted-text text-center max-w-xs hidden md:block mt-2">{stage.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-text text-sm mt-8 max-w-3xl mx-auto">
          This sequence is a website information architecture synthesized from the project family. It is not a claim that a single production platform currently implements all seven stages.
        </p>
      </div>
    </section>
  );
}