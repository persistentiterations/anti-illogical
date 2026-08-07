export type EvidenceStatus =
  | "verified"
  | "partial"
  | "prototype"
  | "local-only"
  | "specification"
  | "architecture"
  | "working-paper"
  | "research-concept"
  | "research"
  | "not-tested"
  | "superseded";

export type EvidenceRecord = {
  id: string;
  project: string;
  capability: string;
  status: EvidenceStatus;
  artifact?: string;
  version?: string;
  commit?: string;
  sha256?: string;
  environment?: string;
  result: string;
  verificationBoundary: string;
  date?: string;
};

export const evidence: EvidenceRecord[] = [
  {
    id: "ev-guardian-audit-001",
    project: "guardian-audit",
    capability: "Generate auditable intake receipt records with source provenance, artifact hashes, manifest hashes, risk assessments, policy state, and guard decisions",
    status: "prototype",
    artifact: "Guardian Audit Service",
    version: "prototype",
    environment: "Local development",
    result: "Receipt generation implemented with source, hash, manifest, risk, and policy checks. Each intake decision produces a structured receipt record.",
    verificationBoundary: "Prototype only. Not production hardened. No live deployment demonstrated. Independent certification not established. Threat coverage and benchmark validation incomplete.",
    date: "2026-08"
  },
  {
    id: "ev-guardian-intake-001",
    project: "guardian-intake",
    capability: "Six-zone intake pipeline architecture (Session Binding → Activation Binding → Quarantine → Traditional Security Analysis → AI-Native Content Analysis → Sanitization → Provenance Capture → Lifecycle Policy → ReceptorEvent → Guard Decision → Controlled Model Representation → Continuity Record → Audit/Retention/Purge)",
    status: "specification",
    artifact: "Guardian Intake Gateway Architecture",
    version: "v1.0",
    environment: "Design specification",
    result: "Complete architecture specification with 13 pipeline stages, 9 receptor module types, and 3 console interfaces defined.",
    verificationBoundary: "Specification only. No implementation exists. Local MVP direction defined but not built. Receptor module taxonomy specified but not implemented.",
    date: "2026-08"
  },
  {
    id: "ev-ephux-001",
    project: "ephux",
    capability: "Local heuristic detection of reasoning-integrity patterns in AI chat interfaces",
    status: "prototype",
    artifact: "EphUX extension",
    version: "v0.1.1",
    environment: "Local development (unpacked extension)",
    result: "Manifest V3 extension implements local heuristic detectors for sycophancy, drift, instruction deviation, unsupported assertion, and identity inflation, with an overlay offering Dismiss / Inspect / Recommend. DOM capture adapters exist for major AI chat interfaces.",
    verificationBoundary: "Local heuristic detection only. Cross-validation network calls stubbed. Level-4 rebuild consent flow stubbed. Detectors for false consensus, over-conservatism, and contradiction suppression not wired. Not independently audited.",
    date: "2026-08"
  },
  {
    id: "ev-ephux-shield-001",
    project: "ephux",
    capability: "Defensive companion detection of malicious or spoofed AI chat sessions",
    status: "prototype",
    artifact: "EphUX Guardian Shield extension",
    version: "v0.1.0",
    environment: "Local development (unpacked extension)",
    result: "Manifest V3 extension uses local zero-trust heuristics to flag phishing, scammers, and interlopers using spoofed or jailbroken AI interfaces. Same reasoning-integrity detectors applied to untrusted chat contexts.",
    verificationBoundary: "Local heuristic detection only. Does not guarantee detection of all phishing attempts. Cross-validation and live Level-4 session salvage out of scope. Not production hardened.",
    date: "2026-08"
  },
  {
    id: "ev-ephux-kernel-001",
    project: "ephux",
    capability: "Activation kernel enforcing Activation Doctrine (purpose anchoring, path integrity, structured continuity)",
    status: "prototype",
    artifact: "EphUX Activation Kernel worker",
    version: "prototype",
    environment: "Cloudflare Workers (deployed prototype)",
    result: "Worker implements an activation layer: purpose + context in, structured JSON out (decision: Supported/Unsupported/Indeterminate, integrity classification, flags, receptor event suggestions, dither spec). Controller pre-filter detects classic prompt injection and exfiltration before model call.",
    verificationBoundary: "Uses lightweight Workers AI model. Controller fallback handles unparsable output. Deployment status not independently confirmed. Not a full AGI safety system.",
    date: "2026-08"
  },
  {
    id: "ev-exomcp-001",
    project: "exomcp",
    capability: "Distributed rotating Canon architecture with 7 roles (Adversary, Ethicist, Mechanic, Archivist, Strategist, Security Sentinel, Viral Sentinel) and synthesis layer producing structured findings with case IDs and audit hashes",
    status: "architecture",
    artifact: "ExoMCP Architecture",
    version: "v1.0",
    environment: "Architecture specification",
    result: "Complete architecture specification with role definitions, isolation requirements, synthesis layer design, and output format specified.",
    verificationBoundary: "Architecture / build-stage project only. No implementation yet. Viral Sentinel separate provider isolation not built. No live monitoring demonstrated. Not independently verified.",
    date: "2026-08"
  },
  {
    id: "ev-viral-sentinel-001",
    project: "viral-sentinel",
    capability: "Isolated detection role for 6 viral RSI threat classes (objective persistence, boundary laundering, unbounded capability expansion, valence inversion, self-certification failure, cross-session/model state diffusion) with veto-level influence",
    status: "architecture",
    artifact: "ExoMCP Architecture — Viral Sentinel Integration",
    version: "v1.0",
    environment: "Architecture specification",
    result: "Role specification complete with isolation properties (separate provider, one-way output), 6 detection criteria, and veto-level integration with Security Sentinel defined.",
    verificationBoundary: "Architecture / proposed monitoring role only. No implementation. Separate provider infrastructure not built. No live detection demonstrated. Isolation properties theoretical.",
    date: "2026-08"
  },
  {
    id: "ev-viral-sentinel-sera-001",
    project: "viral-sentinel",
    capability: "SERA Viral Sentinel specification with inflammation scoring (0.0–1.0) and response protocols",
    status: "research",
    artifact: "SERA Viral Sentinel Spec",
    version: "v0.1",
    environment: "Research specification",
    result: "Specification defines continuous inflammation scoring and graded response protocols for activation-level monitoring.",
    verificationBoundary: "Research specification only. No implementation. Scoring thresholds not empirically validated.",
    date: "2026-08"
  },
  {
    id: "ev-audit-engine-001",
    project: "anti-illogical-audit",
    capability: "Combined prototype integrating specificity/GSR/NGR metrics, governance states, multi-AI audit orchestration, coherence-risk concepts, and prototype composite indices",
    status: "prototype",
    artifact: "Anti-Illogical Audit Engine",
    version: "prototype",
    commit: "source-available",
    environment: "Local prototype",
    result: "Working prototype exists per source code. Combines 5 measurement dimensions. Explicitly labeled as combined prototype in source.",
    verificationBoundary: "Prototype only. Source code explicitly identifies as combined prototype. Not production capability. No independent certification. Benchmark validation incomplete. Local prototype only.",
    date: "2026-08"
  },
  {
    id: "ev-ageometrics-001",
    project: "ageometrics",
    capability: "GSR (Geometric Sufficiency Ratio) metric and Ageometrics framework for measuring information loss in representation compression (embeddings, graphs, summaries, attractors, memory topologies)",
    status: "working-paper",
    artifact: "Ageometrics and the Geometric Sufficiency Ratio",
    version: "v0.5",
    environment: "Research paper + minimal reproducible illustration",
    result: "Working paper defines GSR as a task-relative, protocol-dependent measure; specifies NGR, V-GSR, and a residue taxonomy. A minimal reproducible example seeds temporal residue outside a terminal geometric representation and recovers GSR ≈ 0.21 (bootstrap CI [0.189, 0.231]).",
    verificationBoundary: "Working research paper only. Minimal example is illustrative, not broad empirical validation. Sensitivity and observer-envelope testing in progress. Not a commercial certification score. No production implementation.",
    date: "2026-08"
  },
  {
    id: "ev-symid-001",
    project: "symid",
    capability: "Portable cognitive identity protocol and local-first companion extension (handshake, disclosure, compatibility evaluation)",
    status: "prototype",
    artifact: "symid-companion-extension",
    version: "v0.1",
    environment: "Local development (unpacked extension)",
    result: "Protocol specified (v0.1 / v0.3.2). Companion extension prototype stores identity packets locally and implements handshake/disclosure with compatibility evaluation.",
    verificationBoundary: "Local-first prototype only. Client-side encrypted synchronization not built. No deployment or independent audit. Cross-platform integration not demonstrated.",
    date: "2026-08"
  },
  {
    id: "ev-sessionglyph-001",
    project: "sessionglyph",
    capability: "Hashed session continuity packets with 17-field JSON schema and SHA-256 hash chain",
    status: "prototype",
    artifact: "SessionGlyph v0.1.1",
    version: "v0.1.1",
    environment: "Local development",
    result: "Python encoder/decoder and JSON schema implement continuity packets (decisions, open questions, artifacts, changed files, claims to verify, risks, next actions, dissent, compressed summaries, hash chain). Local-first browser extension stores packets in IndexedDB.",
    verificationBoundary: "Local protocol prototype only. No cloud sync or deployment. Automation plan not fully wired end-to-end. Not independently audited.",
    date: "2026-08"
  },
  {
    id: "ev-pwdither-001",
    project: "pwdither",
    capability: "Authentication research model with ephemeral secrets, user glyph selection, obfuscated verification interfaces, browser/app/NFC concepts, and accessibility alternatives (haptic/audio)",
    status: "research-concept",
    artifact: "PWDither research documentation",
    version: "research-concept",
    environment: "Research documentation",
    result: "Research concept documented with ephemeral secret model, glyph selection mechanism, accessibility alternatives proposed, and browser/app/NFC concepts outlined.",
    verificationBoundary: "Authentication concept / prototype direction only. Zero-knowledge security properties not production-verified. Accessibility alternatives not implemented. No deployment demonstrated.",
    date: "2026-08"
  },
  {
    id: "ev-sera-001",
    project: "sera",
    capability: "Measurement framework for software and AI waste (model calls, retries, inference cost, semantic rework, memory churn, anomalous compute, baseline deviation, behavioral change)",
    status: "research",
    artifact: "SERA white paper + reference implementation",
    version: "v2026-05-11",
    environment: "Research framework + experimental Python reference",
    result: "White paper defines a waste taxonomy and metrics (Cost per Functional Unit, Energy per Functional Unit, Validated Output Rate, Retry Multiplier, Context Waste Ratio, Semantic Rework Rate, Drift Cost, Low-Bit Readiness). Experimental reference implementation exists in mcva/sera.py.",
    verificationBoundary: "Research / developing measurement framework. Does not currently detect breaches unless verified. No production implementation. Reference implementation is experimental. Baseline methodology not finalized.",
    date: "2026-08"
  },
  {
    id: "ev-honeyworld-001",
    project: "honeyworld",
    capability: "Defensive research concept for deceptive containment with isolated simulated resources, defender-controlled environment, telemetry, escalation gates, synthetic red-team testing, human oversight",
    status: "research",
    artifact: "Honeyworld Containment white paper",
    version: "v0.1",
    environment: "Research documentation",
    result: "Defensive research white paper documents the concept. Architecture principles, oversight and audit log requirements, and controlled synthetic scenario methodology are specified. Operational details intentionally withheld per non-operational disclosure boundary.",
    verificationBoundary: "Defensive research concept only. No deployment implied or claimed. Operational details (evasion, real target selection, credential abuse, infrastructure compromise, propagation) intentionally omitted. Not a production containment system.",
    date: "2026-08"
  },
  {
    id: "ev-swarm-security-001",
    project: "swarm-security",
    capability: "Distributed-intent threat framing: cross-agent objective correlation, cross-model persistence, boundary laundering, task fragmentation, reconstruction after node loss, capability compounding",
    status: "research",
    artifact: "Long-form research essays + Non-Operational Threat Brief",
    version: "research",
    environment: "Research documentation",
    result: "The swarm is treated as the security boundary. Distributed-intent property taxonomy drafted and linked to ExoMCP / Viral Sentinel monitoring.",
    verificationBoundary: "Research concept / threat framing only. No distributed monitoring implementation. No live demonstration of distributed-intent detection. Does not solve distributed intent today.",
    date: "2026-08"
  }
];

export function getEvidenceByProject(projectSlug: string): EvidenceRecord[] {
  return evidence.filter(e => e.project === projectSlug);
}

export function getEvidenceByStatus(status: EvidenceStatus): EvidenceRecord[] {
  return evidence.filter(e => e.status === status);
}

export function getAllEvidenceStatuses(): EvidenceStatus[] {
  return [
    "verified",
    "partial",
    "prototype",
    "local-only",
    "specification",
    "architecture",
    "working-paper",
    "research-concept",
    "research",
    "not-tested",
    "superseded"
  ];
}
