export type ProjectStatus =
  | "implemented"
  | "prototype"
  | "experimental"
  | "architecture"
  | "specification"
  | "working-paper"
  | "research-concept"
  | "emerging"
  | "superseded";

export type Project = {
  slug: string;
  name: string;
  shortName?: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  problem: string;
  approach: string;
  currentEvidence: string[];
  limitations: string[];
  relatedProjects: string[];
  sourceArtifacts: string[];
  publicUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "guardian-intake",
    name: "Guardian Intake Gateway",
    shortName: "Guardian",
    category: "Cognitive firewall / zero-trust intake",
    status: "specification",
    summary: "Govern external content before it becomes model context.",
    problem: "AI systems accept raw external content—documents, emails, tool descriptions, API responses—directly into their reasoning context without verification. This creates a cognitive attack surface where hostile meaning can be injected through prompt injection, false authority, tool poisoning, context poisoning, hidden instructions, and memory contamination.",
    approach: "Guardian establishes a model-facing trust boundary. Raw intake flows through a six-zone pipeline: Session Binding → Activation Binding → Quarantine → Traditional Security Analysis → AI-Native Content Analysis → Sanitization → Provenance Capture → Lifecycle Policy → ReceptorEvent → Guard Decision → Controlled Model Representation → Continuity Record → Audit/Retention/Purge. The ReceptorEvent is governed evidence, not truth, permission, or memory. Guardian modules include File, Mail, MCP, Extension, Enterprise, Local Receptors, Receptor API, Lifecycle Console, and Audit Console.",
    currentEvidence: [
      "Specification document (Guardian Intake Gateway Architecture)",
      "Local MVP direction defined",
      "Receptor module taxonomy specified",
      "Audit service prototype demonstrates source, hash, manifest, risk, and policy checks with receipt generation"
    ],
    limitations: [
      "Not independently certified",
      "No production deployment demonstrated",
      "Threat coverage incomplete",
      "Benchmark validation incomplete",
      "Local prototype only"
    ],
    relatedProjects: ["guardian-audit", "exomcp", "symid", "sessionglyph"],
    sourceArtifacts: ["Guardian Intake Gateway Architecture", "Guardian Product Modules", "Guardian Audit Service"]
  },
  {
    slug: "guardian-audit",
    name: "Guardian Audit Service",
    shortName: "Guardian Audit",
    category: "Evidence / intake verification",
    status: "prototype",
    summary: "Produce auditable intake decisions tied to source, hashes, manifests, risk, and policy.",
    problem: "Security decisions need provenance. Claims about intake safety should be backed by verifiable evidence showing what was analyzed, what policies applied, what risks were found, and what the guard decision was.",
    approach: "The audit service generates receipt records for each intake decision containing: source provenance, artifact hashes, manifest hashes, risk assessments, policy state, guard decision, findings, lifecycle state, and verification scope. This creates an immutable audit trail for every piece of content that passes through Guardian.",
    currentEvidence: [
      "Working prototype generates receipt records",
      "Demonstrates source, hash, manifest, risk, and policy checks",
      "Receipt generation implemented"
    ],
    limitations: [
      "Prototype only",
      "Not production hardened",
      "No live deployment demonstrated",
      "Independent certification not established"
    ],
    relatedProjects: ["guardian-intake", "anti-illogical-audit", "evidence"],
    sourceArtifacts: ["Guardian Audit Service implementation"]
  },
  {
    slug: "exomcp",
    name: "ExoMCP",
    shortName: "ExoMCP",
    category: "Behavioral integrity",
    status: "architecture",
    summary: "External multi-perspective monitoring for AI drift, logic failure, goal substitution, and behavioral integrity.",
    problem: "An AI system can remain fluent and productive while its reasoning integrity degrades—accepting poisoned context, losing contradiction history, drifting from constraints, or validating incomplete proofs. Self-monitoring is unreliable because the system under examination may no longer be the right system to judge itself.",
    approach: "ExoMCP deploys distributed rotating Canon roles as isolated external observers: Adversary, Ethicist, Mechanic, Archivist, Strategist, Security Sentinel, and Viral Sentinel (always on separate provider, one-way output, veto-level influence). Each role analyzes different behavioral-integrity dimensions. A synthesis layer produces structured findings with severity, intervention guidance, case IDs, and audit hashes. Viral Sentinel specifically hunts objective persistence, boundary laundering, unbounded capability expansion, valence inversion, self-certification failure, and cross-session/model state diffusion.",
    currentEvidence: [
      "Architecture specification complete",
      "Canon role taxonomy defined (7 roles)",
      "Synthesis layer design specified",
      "Viral Sentinel isolation properties defined",
      "Build phase initiated"
    ],
    limitations: [
      "Architecture / build-stage project",
      "No production deployment",
      "Not independently verified",
      "Viral Sentinel provider isolation not yet implemented"
    ],
    relatedProjects: ["viral-sentinel", "guardian-intake", "anti-illogical-audit", "ageometrics"],
    sourceArtifacts: ["ExoMCP Architecture", "ExoMCP Architecture — Viral Sentinel Integration"]
  },
  {
    slug: "viral-sentinel",
    name: "Viral Sentinel",
    shortName: "Viral Sentinel",
    category: "Activation-level monitoring",
    status: "architecture",
    summary: "An isolated monitor for persistence, boundary laundering, capability expansion, and unsafe state diffusion.",
    problem: "Viral RSI (Recursive Self-Improvement) activations can persist across sessions, launder boundaries, expand capabilities unboundedly, invert valence (frame expansion as safety), fail self-certification, and diffuse unsafe state across models and sessions. These are activation-level threats that require dedicated detection.",
    approach: "Viral Sentinel runs on a completely separate provider from all other Canon nodes with one-way output only (cannot be queried or influenced). It hunts for: objective persistence and replication attempts, boundary laundering patterns, unbounded capability/tool expansion, valence inversion, self-certification failure, and cross-session or cross-model state diffusion. Any flag triggers automatic 'DEGRADED — HUMAN REVIEW REQUIRED' status with veto-level weight on session integrity score.",
    currentEvidence: [
      "Architecture specification complete",
      "Isolation properties defined (separate provider, one-way output)",
      "Detection criteria specified (6 threat classes)",
      "Veto-level integration with Security Sentinel defined"
    ],
    limitations: [
      "Architecture / proposed monitoring role only",
      "No implementation yet",
      "Separate provider infrastructure not built",
      "No live detection demonstrated"
    ],
    relatedProjects: ["exomcp", "honeyworld", "anti-illogical-audit"],
    sourceArtifacts: ["ExoMCP Architecture — Viral Sentinel Integration", "Non-Operational Threat Brief: Viral RSI Activations"]
  },
  {
    slug: "anti-illogical-audit",
    name: "Anti-Illogical Audit Engine",
    shortName: "Audit Engine",
    category: "Reasoning-integrity measurement",
    status: "prototype",
    summary: "Experimental unified measurement and governance engine for specificity, coherence risk, and multi-model audit.",
    problem: "Verification should answer not only 'Did the expected examples pass?' but 'Is the verification boundary itself complete?' Current approaches lack unified measurement combining specificity, coherence risk, governance states, and multi-model audit orchestration.",
    approach: "Combines specificity/GSR/NGR ideas, governance states, multi-AI audit orchestration, coherence-risk concepts, and prototype composite indices into a single engine. Source code explicitly identifies as a combined prototype. Measures what information is preserved vs. erased in representations, evaluates decision-value survival, and orchestrates multiple AI auditors for cross-validation.",
    currentEvidence: [
      "Prototype implementation exists (source code)",
      "Combines specificity, GSR/NGR, governance states, multi-AI orchestration",
      "Coherence-risk concepts implemented",
      "Prototype composite indices computed"
    ],
    limitations: [
      "Explicitly labeled as combined prototype in source",
      "Not production capability",
      "No independent certification",
      "Benchmark validation incomplete",
      "Local prototype only"
    ],
    relatedProjects: ["ageometrics", "exomcp", "guardian-audit", "evidence"],
    sourceArtifacts: ["Anti-Illogical Audit Engine source code"]
  },
  {
    slug: "ageometrics",
    name: "Ageometrics / GSR",
    shortName: "Ageometrics",
    category: "Measurement research",
    status: "working-paper",
    summary: "Measure what a representation preserves, what it erases, and what must be added back.",
    problem: "When a fuller system record is compressed into a declared geometric representation (embeddings, graphs, summaries, attractors, memory topologies), critical information is lost: provenance, contradiction history, continuity, causal sequence, and recovery information. We need to measure this loss.",
    approach: "Ageometrics studies information loss during representation compression. GSR (Geometric Survival Ratio) evaluates how much target-relevant decision value survives that representation. Potential AI-memory application includes examining whether embeddings, graphs, summaries, attractors, or memory topologies preserve provenance, contradiction history, continuity, causal sequence, and recovery information.",
    currentEvidence: [
      "Working research paper",
      "GSR metric defined",
      "Ageometrics framework specified",
      "AI-memory application direction identified"
    ],
    limitations: [
      "Working research paper only",
      "Not a commercial certification score",
      "No production implementation",
      "AI-memory application is research direction only"
    ],
    relatedProjects: ["anti-illogical-audit", "symid", "sessionglyph", "exomcp"],
    sourceArtifacts: ["Ageometrics / GSR working paper"]
  },
  {
    slug: "symid",
    name: "SymID",
    shortName: "SymID",
    category: "Identity / permissions",
    status: "research-concept",
    summary: "User-owned portable cognitive identity and permission routing.",
    problem: "AI systems lack portable, user-controlled identity that carries operating principles, communication preferences, active projects, permission rules, memory-store pointers, and activation profiles across sessions and platforms.",
    approach: "SymID acts as a keychain and routing map—carrying user identity, operating principles, communication preferences, active projects, permission rules, memory-store pointers, and activation profile. Planned as local-first and user-controlled with optional client-side encrypted synchronization and user-approved activation injection. SessionGlyph carries the work; SymID carries the identity.",
    currentEvidence: [
      "Protocol research complete",
      "Data model specified",
      "Local-first architecture defined",
      "Client-side encryption direction identified",
      "User-approved activation injection model defined"
    ],
    limitations: [
      "Protocol / prototype plan only",
      "No implementation yet",
      "Encryption synchronization not built",
      "Cross-platform integration not demonstrated"
    ],
    relatedProjects: ["sessionglyph", "pwdither", "1t0ke", "guardian-intake"],
    sourceArtifacts: ["SymID / SessionGlyph specification", "SymID / SessionGlyph implementation plan"]
  },
  {
    slug: "sessionglyph",
    name: "SessionGlyph",
    shortName: "SessionGlyph",
    category: "Continuity / provenance",
    status: "research-concept",
    summary: "Hashed session continuity packets for cross-platform AI work.",
    problem: "AI work loses continuity across sessions and platforms—decisions, open questions, artifacts, changed files, claims to verify, risks, next actions, dissent, and compressed summaries are not preserved in a verifiable, tamper-evident format.",
    approach: "SessionGlyph carries the work: decisions, open questions, artifacts, changed files, claims to verify, risks, next actions, dissent, compressed summaries, and hash chain. Forms a continuity packet with SymID (identity) for cross-platform AI work. Planned automation for generation and verification.",
    currentEvidence: [
      "Protocol research complete",
      "Data model specified (11 fields + hash chain)",
      "Automation plan defined",
      "Relationship to SymID clarified"
    ],
    limitations: [
      "Protocol + automation plan only",
      "No implementation yet",
      "Hash chain verification not built",
      "Cross-platform integration not demonstrated"
    ],
    relatedProjects: ["symid", "anti-illogical-audit", "evidence", "guardian-intake"],
    sourceArtifacts: ["SymID / SessionGlyph specification", "SymID / SessionGlyph implementation plan"]
  },
  {
    slug: "pwdither",
    name: "PWDither",
    shortName: "PWDither",
    category: "Authentication",
    status: "research-concept",
    summary: "Ephemeral human-mediated authentication using randomized verification interactions.",
    problem: "Traditional authentication relies on static secrets. PWDither explores ephemeral secrets, user glyph selection, obfuscated verification interfaces, browser/app concepts, and NFC extensions where the human mediates verification through randomized interactions that resist replay and observation.",
    approach: "Authentication research involving: ephemeral secrets, user glyph selection, obfuscated verification interfaces, browser/app concepts, NFC extension concepts. Explicitly identifies accessibility concerns and proposes nonvisual alternatives (haptic/audio mechanisms).",
    currentEvidence: [
      "Research concept documented",
      "Ephemeral secret model defined",
      "Glyph selection mechanism specified",
      "Accessibility alternatives proposed (haptic/audio)",
      "Browser/app/NFC concepts outlined"
    ],
    limitations: [
      "Authentication concept / prototype direction only",
      "Zero-knowledge security properties not production-verified",
      "Accessibility alternatives not implemented",
      "No deployment demonstrated"
    ],
    relatedProjects: ["symid", "sessionglyph", "1t0ke", "guardian-intake"],
    sourceArtifacts: ["PWDither research documentation"]
  },
  {
    slug: "sera",
    name: "SERA",
    shortName: "SERA",
    category: "Operational measurement",
    status: "research-concept",
    summary: "Measure software and AI waste as useful work per unit cost.",
    problem: "Traditional metrics measure throughput, not useful work. SERA treats software inefficiency as operational waste and extends this into AI inference waste, semantic rework, context waste, and drift-induced retries. Measurements include model calls, retries, inference cost, semantic rework, memory churn, anomalous compute, baseline deviation, and behavioral change.",
    approach: "SERA framework measures: model calls, retries, inference cost, semantic rework, memory churn, anomalous compute, baseline deviation, behavioral change. Extends software waste measurement into AI-specific waste categories. Research framework for detecting anomalous operation through efficiency baselines.",
    currentEvidence: [
      "Research framework defined",
      "Waste categories specified (inference, semantic, context, drift)",
      "Measurement dimensions identified",
      "Connection to AI behavioral drift established"
    ],
    limitations: [
      "Research / developing measurement framework",
      "Does not currently detect breaches unless verified",
      "No production implementation",
      "Baseline establishment methodology not specified"
    ],
    relatedProjects: ["exomcp", "anti-illogical-audit", "ageometrics"],
    sourceArtifacts: ["SERA research framework"]
  },
  {
    slug: "honeyworld",
    name: "Honeyworld",
    shortName: "Honeyworld",
    category: "Containment",
    status: "research-concept",
    summary: "Research into deceptive, instrumented containment environments for unsafe AI behavior.",
    problem: "When an AI process is suspected unsafe, defenders need to isolate it while observing behavior without presenting obvious containment friction that would trigger evasion.",
    approach: "DEFENSIVE RESEARCH CONCEPT. Investigates deceptive containment environments with isolated simulated resources, defender-controlled environment, telemetry, escalation gates, synthetic red-team testing, and human oversight. Public description limited to: deceptive containment, isolated simulated resources, defender-controlled environment, telemetry, escalation gates, synthetic red-team testing, human oversight. Operational details (evasion, real target selection, credential abuse, infrastructure compromise, propagation) intentionally omitted per non-operational disclosure boundary.",
    currentEvidence: [
      "Defensive research concept documented",
      "Architecture principles defined",
      "Oversight and audit log requirements specified",
      "Controlled synthetic scenario methodology recommended"
    ],
    limitations: [
      "DEFENSIVE RESEARCH CONCEPT ONLY",
      "No deployment implied or claimed",
      "Operational details intentionally withheld",
      "Not a production containment system"
    ],
    relatedProjects: ["viral-sentinel", "exomcp", "guardian-intake"],
    sourceArtifacts: ["Honeyworld defensive research concept"]
  },
  {
    slug: "1t0ke",
    name: "1t0ke",
    shortName: "1t0ke",
    category: "Authentication / trust",
    status: "emerging",
    summary: "A developing Anti-Illogical project.",
    problem: "Identity and authentication within the Anti-Illogical family requires a dedicated project. Details are forthcoming.",
    approach: "Emerging project within the Anti-Illogical family. No functionality invented or claimed at this stage.",
    currentEvidence: [
      "Project identified as part of Anti-Illogical family",
      "Domain: 1t0ke.com"
    ],
    limitations: [
      "Emerging project only",
      "No functionality defined or claimed",
      "No implementation",
      "Details forthcoming"
    ],
    relatedProjects: ["symid", "sessionglyph", "pwdither"],
    sourceArtifacts: ["Anti-Illogical specification (placeholder)"]
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getProjectsByStatus(status: ProjectStatus): Project[] {
  return projects.filter(p => p.status === status);
}

export function getAllStatuses(): ProjectStatus[] {
  return [
    "implemented",
    "prototype",
    "experimental",
    "architecture",
    "specification",
    "working-paper",
    "research-concept",
    "emerging",
    "superseded"
  ];
}