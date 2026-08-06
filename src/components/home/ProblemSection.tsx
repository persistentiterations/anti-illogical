"use client";

import { Slash } from "@/components/ui/Slash";

const computational = [
  "malicious code",
  "exploits",
  "credentials",
  "privilege escalation",
  "malware",
  "network abuse",
];

const cognitive = [
  "prompt injection",
  "false authority",
  "poisoned context",
  "hidden instructions",
  "tool poisoning",
  "memory contamination",
  "contradiction loss",
  "false closure",
  "behavioral drift",
  "unsafe state propagation",
];

export function ProblemSection() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="problem-heading">
      <div className="container-narrow">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 id="problem-heading" className="section-heading mb-4">
            AI opened a second attack surface.
          </h2>
          <p className="section-subheading">
            Traditional security protects machines from hostile execution. AI also needs protection from hostile meaning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <div className="card">
            <h3 className="text-lg font-semibold text-near-white mb-4 flex items-center gap-2">
              <span className="text-primary-red">//</span>
              Computational attack surface
            </h3>
            <ul className="space-y-2 text-muted-text">
              {computational.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <span className="text-primary-red/60">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-near-white mb-4 flex items-center gap-2">
              <span className="text-primary-red">//</span>
              Cognitive attack surface
            </h3>
            <ul className="space-y-2 text-muted-text">
              {cognitive.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <span className="text-primary-red">→</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-xs text-primary-red/70 mt-4 italic">
              Guardian's source material specifically identifies prompt injection, indirect injection, tool poisoning, context poisoning, false authority, hidden instructions, exfiltration traps, malicious tool use, memory contamination, excessive agency, and lifecycle evasion as AI-native intake risks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}