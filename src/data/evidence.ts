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
    capability: "GSR (Geometric Survival Ratio) metric and Ageometrics framework for measuring information loss in representation compression (embeddings, graphs, summaries, attractors, memory topologies)",
    status: "working-paper",
    artifact: "Ageometrics / GSR working paper",
    version: "working-paper",
    environment: "Research documentation",
    result: "Working research paper defines GSR metric, Ageometrics framework, and identifies AI-memory application direction for provenance, contradiction history, continuity, causal sequence, and recovery information preservation.",
    verificationBoundary: "Working research paper only. Not a commercial certification score. No production implementation. AI-memory application is research direction only. No empirical validation published.",
    date: "2026-08"
  },
  {
    id: "ev-symid-001",
    project: "symid",
    capability: "Protocol specification for portable cognitive identity carrying user identity, operating principles, communication preferences, active projects, permission rules, memory-store pointers, and activation profile",
    status: "research-concept",
    artifact: "SymID / SessionGlyph specification",
    version: "protocol-research",
    environment: "Protocol research",
    result: "Protocol research complete. Data model specified. Local-first architecture defined. Client-side encryption direction identified. User-approved activation injection model defined.",
    verificationBoundary: "Protocol / prototype plan only. No implementation. Encryption synchronization not built. Cross-platform integration not demonstrated. No deployment.",
    date: "2026-08"
  },
  {
    id: "ev-sessionglyph-001",
    project: "sessionglyph",
    capability: "Protocol specification for hashed session continuity packets with 11 fields (decisions, open questions, artifacts, changed files, claims to verify, risks, next actions, dissent, compressed summaries, hash chain)",
    status: "research-concept",
    artifact: "SymID / SessionGlyph specification",
    version: "protocol-research",
    environment: "Protocol research",
    result: "Protocol research complete. Data model specified with 11 fields + hash chain. Automation plan defined. Relationship to SymID clarified (SymID = keychain, SessionGlyph = the work).",
    verificationBoundary: "Protocol + automation plan only. No implementation. Hash chain verification not built. Cross-platform integration not demonstrated. No deployment.",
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
    artifact: "SERA research framework",
    version: "research-framework",
    environment: "Research framework",
    result: "Research framework defines waste categories (inference, semantic, context, drift), measurement dimensions, and connection to AI behavioral drift detection through efficiency baselines.",
    verificationBoundary: "Research / developing measurement framework. Does not currently detect breaches unless verified. No production implementation. Baseline establishment methodology not specified. No empirical validation.",
    date: "2026-08"
  },
  {
    id: "ev-honeyworld-001",
    project: "honeyworld",
    capability: "Defensive research concept for deceptive containment with isolated simulated resources, defender-controlled environment, telemetry, escalation gates, synthetic red-team testing, human oversight",
    status: "research",
    artifact: "Honeyworld defensive research concept",
    version: "research-concept",
    environment: "Research documentation",
    result: "Defensive research concept documented with architecture principles, oversight and audit log requirements, controlled synthetic scenario methodology. Operational details intentionally withheld per non-operational disclosure boundary.",
    verificationBoundary: "DEFENSIVE RESEARCH CONCEPT ONLY. No deployment implied or claimed. Operational details (evasion, real target selection, credential abuse, infrastructure compromise, propagation) intentionally omitted. Not a production containment system.",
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