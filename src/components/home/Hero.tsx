"use client";

import { LogoMark, Slash } from "@/components/ui/Slash";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative py-20 md:py-32 lg:py-40" aria-labelledby="hero-heading">
      <div className="container-narrow">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-primary-red text-sm font-medium mb-6">
            <LogoMark size="sm" />
            <span>Anti-Illogical</span>
          </div>

          <h1 id="hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6 text-balance">
            Security for systems that can be wrong in convincing ways.
          </h1>

          <div className="prose prose-invert max-w-none text-muted-text text-lg md:text-xl leading-relaxed mb-10 text-left">
            <p className="mb-4">
              AI failure does not always look like failure. A system can remain fluent and useful while accepting poisoned context, losing track of contradictions, drifting from constraints, trusting fabricated evidence, inheriting corrupted memory, or validating an incomplete proof.
            </p>
            <p>
              Anti-Illogical is a developing family of tools, architectures, measurements, and defensive research for protecting machine reasoning.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/stack" 
              className="inline-flex items-center justify-center px-6 py-3 text-lg gap-2 font-medium rounded-lg bg-primary-red text-near-white hover:bg-dark-red border border-primary-red transition-all duration-200 focus-visible-ring"
            >
              Explore the Protection Stack
            </Link>
            <Link 
              href="/projects" 
              className="inline-flex items-center justify-center px-6 py-3 text-lg gap-2 font-medium rounded-lg bg-raised-dark text-near-white border border-border hover:border-primary-red/50 hover:bg-raised-dark/80 transition-all duration-200 focus-visible-ring"
            >
              See the Projects
            </Link>
          </div>
        </div>

        <div className="mt-20 md:mt-28 relative" role="img" aria-label="Reasoning path diagram showing multiple paths converging, one becoming malformed and interrupted by a red slash">
          <ReasoningPathDiagram />
        </div>
      </div>
    </section>
  );
}

function ReasoningPathDiagram() {
  return (
    <div className="relative h-48 md:h-64">
      <svg viewBox="0 0 800 400" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A7ADB7" />
            <stop offset="50%" stopColor="#668AB5" />
            <stop offset="100%" stopColor="#A7ADB7" />
          </linearGradient>
          <linearGradient id="badPathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A7ADB7" />
            <stop offset="60%" stopColor="#E23B3B" />
            <stop offset="100%" stopColor="#E23B3B" />
          </linearGradient>
        </defs>

        {/* Normal paths */}
        <path d="M50,200 Q200,100 400,150 Q600,200 750,180" stroke="url(#pathGradient)" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        <path d="M50,250 Q200,300 400,250 Q600,200 750,220" stroke="url(#pathGradient)" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        <path d="M50,150 Q200,180 400,200 Q600,220 750,240" stroke="url(#pathGradient)" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.4" />

        {/* Malformed path */}
        <path d="M50,300 Q200,350 350,320 Q420,280 480,340 Q550,260 620,320" stroke="url(#badPathGradient)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="8,4" />

        {/* Red slash interrupting the bad path */}
        <g transform="translate(480, 300) rotate(-45)">
          <rect x="-2" y="-30" width="4" height="60" fill="#E23B3B" rx="2" />
        </g>

        {/* Nodes on normal paths */}
        <circle cx="400" cy="150" r="6" fill="#4FA875" opacity="0.8" />
        <circle cx="400" cy="250" r="6" fill="#4FA875" opacity="0.8" />
        <circle cx="400" cy="200" r="6" fill="#4FA875" opacity="0.6" />

        {/* Node on bad path before slash */}
        <circle cx="350" cy="320" r="6" fill="#E23B3B" opacity="0.8" />
        {/* Node on bad path after slash (faded) */}
        <circle cx="550" cy="260" r="6" fill="#E23B3B" opacity="0.3" />
        <circle cx="620" cy="320" r="6" fill="#E23B3B" opacity="0.2" />
      </svg>
    </div>
  );
}