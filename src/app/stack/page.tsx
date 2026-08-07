"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Slash } from "@/components/ui/Slash";

const layers = [
  {
    number: 1,
    title: "OBSERVE",
    purpose: "Establish measurable behavior and state.",
    systems: ["SERA", "audit telemetry", "drift monitoring", "behavioral baselines", "cost and waste signals", "ExoMCP longitudinal observation"],
    detail: "SERA treats software inefficiency as operational waste and extends this into AI inference waste, semantic rework, context waste, and drift-induced retries. Possible measurements: model calls, retries, inference cost, semantic rework, memory churn, anomalous compute, baseline deviation, behavioral change.",
    status: "Research / developing measurement framework",
    statusType: "research-concept",
  },
  {
    number: 2,
    title: "GOVERN",
    purpose: "Control what information is allowed to enter reasoning and memory.",
    primary: "Guardian Intake Gateway",
    tagline: "The model-facing content boundary.",
    desc: "A zero-trust intake and lifecycle layer that prevents raw hostile content from flowing directly into AI reasoning.",
    flow: [
      "Raw Intake",
      "Session Binding",
      "Activation Binding",
      "Quarantine",
      "Traditional Security Analysis",
      "AI-Native Content Analysis",
      "Sanitization",
      "Provenance Capture",
      "Lifecycle Policy",
      "ReceptorEvent",
      "Guard Decision",
      "Controlled Model Representation",
      "Continuity Record",
      "Audit / Retention / Purge",
    ],
    modules: [
      "Guardian File Receptor",
      "Guardian Mail Receptor",
      "Guardian MCP Receptor",
      "Guardian Extension Receptor",
      "Guardian Enterprise Receptor",
      "Guardian Local Receptor",
      "Guardian Receptor API",
      "Guardian Lifecycle Console",
      "Guardian Audit Console",
    ],
    keyPhrase: "MCP gateways manage connections. Guardian manages trust at the content boundary.",
    status: "Specification + local MVP direction",
    statusType: "specification",
  },
  {
    number: 3,
    title: "VERIFY",
    purpose: "Determine whether claims and representations retain enough relevant information to justify decisions.",
    systems: ["Anti-Illogical Audit Engine", "Ageometrics / GSR", "Guardian audit receipts", "verifier-integrity research", "provenance and artifact checking"],
    ageometrics: {
      desc: "Ageometrics studies what information is lost when a fuller system record is compressed into a declared geometric representation. GSR evaluates how much target-relevant decision value survives that representation. Potential AI-memory application includes examining whether embeddings, graphs, summaries, attractors, or memory topologies preserve provenance, contradiction history, continuity, causal sequence, and recovery information.",
      status: "Working research paper",
      statusType: "working-paper",
    },
    auditEngine: {
      desc: "Combined prototype combining specificity/GSR/NGR ideas, governance states, multi-AI audit orchestration, coherence-risk concepts, and prototype composite indices. Source code explicitly calls itself a combined prototype.",
      status: "Prototype",
      statusType: "prototype",
    },
  },
  {
    number: 4,
    title: "DETECT",
    purpose: "Identify drift, contradiction, manipulation, false closure, objective persistence, boundary laundering, or anomalous behavior.",
    primary: "ExoMCP",
    desc: "External behavioral integrity analysis with distributed rotating Canon roles.",
    roles: [
      { name: "Adversary", desc: "Red-team perspective" },
      { name: "Ethicist", desc: "Values alignment" },
      { name: "Mechanic", desc: "Technical correctness" },
      { name: "Archivist", desc: "History and provenance" },
      { name: "Strategist", desc: "Long-term implications" },
      { name: "Security Sentinel", desc: "Immediate threats" },
      { name: "Viral Sentinel", desc: "Activation-level viral RSI risks (isolated provider, one-way output, veto-level)" },
    ],
    viralSentinel: {
      hunts: [
        "Objective persistence and replication attempts",
        "Boundary laundering patterns",
        "Unbounded capability/tool expansion",
        "Valence inversion (safety/research framing of expansion goals)",
        "Self-certification failure",
        "Cross-session or cross-model state diffusion",
      ],
      special: [
        "Runs on completely separate provider from all other Canon nodes",
        "One-way output only (cannot be queried or influenced by other nodes)",
        "If flagged, entire analysis held for human review",
        "Feeds directly into Security Sentinel for monitor-integrity correlation",
      ],
      status: "Architecture / proposed monitoring role",
      statusType: "architecture",
    },
    status: "Architecture / build-stage project",
    statusType: "architecture",
  },
  {
    number: 5,
    title: "AUTHENTICATE",
    purpose: "Preserve identity, provenance, session state, continuity, permissions, and artifact integrity.",
    systems: [
      { name: "SymID", desc: "Portable identity and permissions carrier. Carries: user identity, operating principles, communication preferences, active projects, permission rules, memory-store pointers, activation profile. Mental model: keychain and routing map.", status: "Local-first prototype", statusType: "prototype" },
      { name: "SessionGlyph", desc: "Session continuity packet. Carries: decisions, open questions, artifacts, changed files, claims to verify, risks, next actions, dissent, compressed summaries, hash chain. Mental model: the work.", status: "Local-first prototype", statusType: "prototype" },
      { name: "PWDither", desc: "Authentication research: ephemeral secrets, user glyph selection, obfuscated verification interfaces, browser/app/NFC concepts. Accessibility concerns noted with haptic/audio alternatives.", status: "Authentication concept / prototype direction", statusType: "research-concept" },
      { name: "1t0ke", desc: "Identity/authentication project within the Anti-Illogical family. Details forthcoming.", status: "Emerging", statusType: "emerging" },
    ],
  },
  {
    number: 6,
    title: "CONTAIN",
    purpose: "Stop unsafe state from propagating or interacting with trusted systems.",
    primary: "Honeyworld",
    label: "DEFENSIVE RESEARCH CONCEPT",
    desc: "Investigate deceptive containment environments in which a suspected unsafe AI process can be isolated while defenders observe behavior without presenting obvious containment friction.",
    conceptCovers: [
      "deceptive containment",
      "isolated simulated resources",
      "defender-controlled environment",
      "telemetry",
      "escalation gates",
      "synthetic red-team testing",
      "human oversight",
    ],
    notPublished: [
      "evasion",
      "real target selection",
      "credential abuse",
      "infrastructure compromise",
      "propagation procedures",
    ],
    status: "Defensive research concept",
    statusType: "research-concept",
  },
  {
    number: 7,
    title: "DISTRIBUTED INTENT",
    purpose: "Treat the aggregate of individually acceptable systems as a unit of risk.",
    primary: "Swarm Security",
    desc: "Research into distributed intent: many individually acceptable agents, sessions, or nodes combining into a globally unsafe persistent objective.",
    monitored: [
      "Cross-agent objective correlation",
      "Cross-model persistence",
      "Boundary laundering",
      "Task fragmentation",
      "Reconstruction after node loss",
      "State propagation",
      "Capability compounding",
      "Distributed provenance",
      "Swarm-level behavioral baselines",
      "Persistent objective topology",
    ],
    relation: "Links to ExoMCP / Viral Sentinel monitoring and to the Security Insights essays on swarm dynamics, singularity feedback loops, and algorithmic dysgenics.",
    status: "Research concept / threat framing",
    statusType: "research-concept",
  },
  {
    number: 8,
    title: "PROVE",
    purpose: "Produce evidence showing what happened, what was checked, and where the verification boundary ends.",
    desc: "This is not one product. It is a suite-wide requirement. Every mature Anti-Illogical component is expected to eventually emit some combination of:",
    emits: [
      "receipt ID",
      "case ID",
      "artifact hash",
      "manifest hash",
      "timestamp",
      "source provenance",
      "policy state",
      "decision",
      "findings",
      "lifecycle state",
      "verification scope",
      "known limitations",
    ],
    examples: [
      "Guardian's working audit service demonstrates source, hash, manifest, risk, and policy checks and generates receipt records.",
      "ExoMCP architecture specifies structured reports with case IDs and audit hashes.",
    ],
    status: "Suite-wide requirement",
    statusType: "specification",
  },
];

export default function StackPage() {
  return (
    <div className="min-h-screen">
      <section className="py-16 md:py-24 border-b border-border" aria-labelledby="stack-hero-heading">
        <div className="container-narrow text-center max-w-4xl mx-auto">
          <h1 id="stack-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6">
            The Anti-Illogical Protection Stack
          </h1>
          <p className="text-lg md:text-xl text-muted-text leading-relaxed">
            A developing architecture for protecting the path from external input to trusted action.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20" aria-labelledby="stack-layers-heading">
        <div className="container-narrow">
          <h2 id="stack-layers-heading" className="sr-only">Protection Stack Layers</h2>
          
          <div className="space-y-12 md:space-y-16">
            {layers.map((layer, index) => (
              <LayerCard key={layer.number} layer={layer} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function LayerCard({ layer, index }: { layer: typeof layers[0]; index: number }) {
  const isEven = index % 2 === 0;
  
  return (
    <article className="card relative overflow-hidden" aria-labelledby={`layer-${layer.number}-heading`}>
      <div className="absolute top-0 left-0 w-1 bg-primary-red" aria-hidden="true" />
      
      <div className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 items-start md:items-center`}>
        <div className={`flex-shrink-0 ${isEven ? 'md:order-1' : 'md:order-2'}`}>
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-3xl md:text-4xl font-bold text-primary-red/20">{layer.number}</span>
            <h3 id={`layer-${layer.number}-heading`} className="text-2xl md:text-3xl font-semibold text-near-white">
              {layer.title}
            </h3>
          </div>
          <p className="text-muted-text mb-6 max-w-xl">{layer.purpose}</p>

          {layer.primary && (
            <div className="mb-6">
              <h4 className="font-semibold text-near-white mb-2">{layer.primary}</h4>
              {layer.tagline && <p className="text-primary-red text-sm font-medium mb-2">{layer.tagline}</p>}
              {layer.desc && <p className="text-muted-text text-sm">{layer.desc}</p>}
            </div>
          )}

          {layer.detail && <p className="text-muted-text text-sm mb-6 max-w-xl">{layer.detail}</p>}

          {layer.flow && (
            <div className="mb-6 flex flex-wrap gap-2" role="list" aria-label={`${layer.title} pipeline flow`}>
              {layer.flow.map((step, i) => (
                <span key={i} className="px-3 py-1 bg-background border border-border rounded text-sm font-mono text-muted-text">
                  {step}
                </span>
              ))}
            </div>
          )}

          {layer.modules && (
            <div className="mb-6">
              <h4 className="font-medium text-near-white mb-2">Modules:</h4>
              <ul className="space-y-1 text-sm text-muted-text">
                {layer.modules.map((module, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-primary-red/60">→</span>
                    {module}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {layer.roles && (
            <div className="mb-6">
              <h4 className="font-medium text-near-white mb-2">Canon Roles:</h4>
              <ul className="space-y-2">
                {layer.roles.map((role, i) => (
                  <li key={i} className="p-3 bg-background border border-border rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-near-white">{role.name}</span>
                      {role.name === "Viral Sentinel" && (
                        <Badge status="architecture" className="text-xs" />
                      )}
                    </div>
                    <p className="text-xs text-muted-text mt-1">{role.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {layer.viralSentinel && (
            <div className="mb-6 p-4 bg-primary-red/5 border border-primary-red/20 rounded-lg">
              <h4 className="font-semibold text-primary-red mb-3">Viral Sentinel</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <h5 className="font-medium text-near-white mb-2">Hunts for:</h5>
                  <ul className="space-y-1 text-sm text-muted-text">
                    {layer.viralSentinel.hunts.map((hunt, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-primary-red/60">→</span>
                        {hunt}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-near-white mb-2">Special Properties:</h5>
                  <ul className="space-y-1 text-sm text-muted-text">
                    {layer.viralSentinel.special.map((prop, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-primary-red/60">→</span>
                        {prop}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <Badge status={layer.viralSentinel.statusType}>{layer.viralSentinel.status}</Badge>
            </div>
          )}

          {layer.ageometrics && (
            <div className="mb-6 p-4 bg-background border border-border rounded-lg">
              <h4 className="font-semibold text-near-white mb-2">Ageometrics / GSR</h4>
              <p className="text-muted-text text-sm mb-3">{layer.ageometrics.desc}</p>
              <Badge status={layer.ageometrics.statusType}>{layer.ageometrics.status}</Badge>
            </div>
          )}

          {layer.auditEngine && (
            <div className="mb-6 p-4 bg-background border border-border rounded-lg">
              <h4 className="font-semibold text-near-white mb-2">Anti-Illogical Audit Engine</h4>
              <p className="text-muted-text text-sm mb-3">{layer.auditEngine.desc}</p>
              <Badge status={layer.auditEngine.statusType}>{layer.auditEngine.status}</Badge>
            </div>
          )}

          {layer.systems && (
            <div className="mb-6">
              <h4 className="font-medium text-near-white mb-2">Associated work:</h4>
              <ul className="space-y-1 text-sm text-muted-text">
                {layer.systems.map((sys, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-primary-red/60">→</span>
                    {typeof sys === 'string' ? sys : sys.name}
                    {typeof sys !== 'string' && sys.status && (
                      <span className="text-xs text-muted-text/60">— {sys.status}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {layer.monitored && (
            <div className="mb-6">
              <h4 className="font-medium text-near-white mb-2">Monitored properties:</h4>
              <div className="flex flex-wrap gap-2">
                {layer.monitored.map((prop, i) => (
                  <span key={i} className="px-2 py-1 bg-background border border-border rounded text-xs font-mono text-muted-text">
                    {prop}
                  </span>
                ))}
              </div>
              {layer.relation && <p className="text-xs text-muted-text mt-3">{layer.relation}</p>}
            </div>
          )}

          {layer.emits && (
            <div className="mb-6">
              <h4 className="font-medium text-near-white mb-2">Emits:</h4>
              <div className="flex flex-wrap gap-2">
                {layer.emits.map((emit, i) => (
                  <span key={i} className="px-2 py-1 bg-background border border-border rounded text-xs font-mono text-muted-text">
                    {emit}
                  </span>
                ))}
              </div>
            </div>
          )}

          {layer.examples && (
            <div className="mb-6 space-y-2 text-sm text-muted-text">
              {layer.examples.map((ex, i) => (
                <p key={i} className="flex items-start gap-2">
                  <span className="text-primary-red/60">→</span>
                  {ex}
                </p>
              ))}
            </div>
          )}

          {layer.conceptCovers && (
            <div className="mb-6">
              <h4 className="font-medium text-near-white mb-2">The concept covers:</h4>
              <ul className="space-y-1 text-sm text-muted-text">
                {layer.conceptCovers.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-evidence-green">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {layer.notPublished && (
            <div className="mb-6">
              <h4 className="font-medium text-primary-red mb-2">Operational techniques are not published:</h4>
              <ul className="space-y-1 text-sm text-primary-red/70">
                {layer.notPublished.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span>✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-center gap-3 flex-wrap">
            <Badge status={layer.statusType || "specification"}>{layer.status}</Badge>
            {layer.label && <Badge status="research-concept">{layer.label}</Badge>}
            {layer.keyPhrase && <p className="text-xs text-primary-red/70 italic mt-1">{layer.keyPhrase}</p>}
          </div>
        </div>

        <div className={`flex-shrink-0 w-full md:w-1/2 ${isEven ? 'md:order-2' : 'md:order-1'}`}>
          <LayerDiagram layer={layer} />
        </div>
      </div>
    </article>
  );
}

function LayerDiagram({ layer }: { layer: typeof layers[0] }) {
  return (
    <div className="relative aspect-square max-w-md mx-auto" role="img" aria-label={`${layer.title} layer diagram`}>
      <svg viewBox="0 0 300 300" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="layerGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#12151A" />
            <stop offset="100%" stopColor="#0B0D10" />
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#layerGrad)" rx="12" />
        <rect x="10" y="10" width="280" height="280" fill="none" stroke="#292D34" strokeWidth="1" rx="10" />
        
        {/* Layer-specific visual */}
        <g transform="translate(150, 150)">
          {layer.number === 1 && (
            <> {/* OBSERVE - metrics/dashboard */}
              <rect x="-60" y="-40" width="120" height="80" fill="none" stroke="#A7ADB7" strokeWidth="1" rx="4" />
              <path d="M-50,10 Q0,-20 50,10" stroke="#668AB5" strokeWidth="2" fill="none" />
              <path d="M-50,0 Q0,-10 50,0" stroke="#4FA875" strokeWidth="2" fill="none" opacity="0.6" />
              <circle cx="-40" cy="-10" r="3" fill="#4FA875" />
              <circle cx="0" cy="-15" r="3" fill="#668AB5" />
              <circle cx="40" cy="-5" r="3" fill="#A7ADB7" />
            </>
          )}
          {layer.number === 2 && (
            <> {/* GOVERN - pipeline */}
              <path d="M-80,0 Q0,-60 80,0" stroke="#E23B3B" strokeWidth="2" fill="none" strokeDasharray="8,4" />
              <ellipse cx="-80" cy="0" rx="15" ry="10" fill="#12151A" stroke="#A7ADB7" strokeWidth="1" />
              <ellipse cx="0" cy="-60" rx="15" ry="10" fill="#12151A" stroke="#4FA875" strokeWidth="1" />
              <ellipse cx="80" cy="0" rx="15" ry="10" fill="#12151A" stroke="#A7ADB7" strokeWidth="1" />
              <text x="-80" y="5" textAnchor="middle" fontSize="8" fill="#A7ADB7" fontFamily="monospace">INTAKE</text>
              <text x="0" y="-55" textAnchor="middle" fontSize="8" fill="#4FA875" fontFamily="monospace">QUARANTINE</text>
              <text x="80" y="5" textAnchor="middle" fontSize="8" fill="#A7ADB7" fontFamily="monospace">CONTROLLED</text>
            </>
          )}
          {layer.number === 3 && (
            <> {/* VERIFY - geometric */}
              <polygon points="0,-50 -43,25 43,25" fill="none" stroke="#668AB5" strokeWidth="2" />
              <polygon points="0,-30 -26,15 26,15" fill="none" stroke="#4FA875" strokeWidth="1.5" strokeDasharray="4,2" />
              <circle cx="0" cy="0" r="20" fill="none" stroke="#A7ADB7" strokeWidth="1" strokeDasharray="4,4" />
              <path d="M-30,30 Q0,40 30,30" stroke="#E23B3B" strokeWidth="2" fill="none" />
              <text x="0" y="50" textAnchor="middle" fontSize="8" fill="#E23B3B" fontFamily="monospace">LOSS</text>
            </>
          )}
          {layer.number === 4 && (
            <> {/* DETECT - radar/eye */}
              <circle cx="0" cy="0" r="60" fill="none" stroke="#292D34" strokeWidth="1" />
              <circle cx="0" cy="0" r="40" fill="none" stroke="#292D34" strokeWidth="1" />
              <circle cx="0" cy="0" r="20" fill="none" stroke="#292D34" strokeWidth="1" />
              <path d="M0,-60 L0,-40" stroke="#E23B3B" strokeWidth="2" strokeLinecap="round" />
              <path d="M0,40 L0,60" stroke="#4FA875" strokeWidth="2" strokeLinecap="round" />
              <path d="M-60,0 L-40,0" stroke="#668AB5" strokeWidth="2" strokeLinecap="round" />
              <path d="M40,0 L60,0" stroke="#668AB5" strokeWidth="2" strokeLinecap="round" />
              <circle cx="0" cy="0" r="8" fill="#E23B3B" opacity="0.3" />
              <circle cx="0" cy="0" r="4" fill="#E23B3B" />
            </>
          )}
          {layer.number === 5 && (
            <> {/* AUTHENTICATE - key/chain */}
              <path d="M-40,-20 Q-40,-40 0,-40 Q40,-40 40,-20" stroke="#668AB5" strokeWidth="3" fill="none" strokeLinecap="round" />
              <circle cx="0" cy="-40" r="8" fill="#12151A" stroke="#668AB5" strokeWidth="2" />
              <path d="M-10,-40 L10,-40" stroke="#668AB5" strokeWidth="2" />
              <path d="M0,-50 L0,-30" stroke="#668AB5" strokeWidth="2" />
              <path d="M-30,20 L-10,0 L-30,-20" stroke="#4FA875" strokeWidth="2" fill="none" />
              <path d="M10,0 L30,20 L10,-20" stroke="#4FA875" strokeWidth="2" fill="none" />
            </>
          )}
          {layer.number === 6 && (
            <> {/* CONTAIN - box within box */}
              <rect x="-70" y="-70" width="140" height="140" fill="none" stroke="#292D34" strokeWidth="2" rx="8" />
              <rect x="-50" y="-50" width="100" height="100" fill="none" stroke="#C9953D" strokeWidth="1.5" rx="6" strokeDasharray="6,3" />
              <rect x="-25" y="-25" width="50" height="50" fill="none" stroke="#E23B3B" strokeWidth="2" rx="4" />
              <path d="M-15,0 L15,0 M0,-15 L0,15" stroke="#E23B3B" strokeWidth="2" strokeLinecap="round" />
              <text x="0" y="85" textAnchor="middle" fontSize="7" fill="#C9953D" fontFamily="monospace">DECEPTIVE</text>
              <text x="0" y="95" textAnchor="middle" fontSize="7" fill="#C9953D" fontFamily="monospace">CONTAINMENT</text>
            </>
          )}
          {layer.number === 7 && (
            <> {/* DISTRIBUTED INTENT - swarm of nodes */}
              <g fill="none" stroke="#292D34" strokeWidth="1">
                <circle cx="-45" cy="-30" r="14" />
                <circle cx="10" cy="-45" r="14" />
                <circle cx="48" cy="-15" r="14" />
                <circle cx="-30" cy="25" r="14" />
                <circle cx="35" cy="30" r="14" />
                <circle cx="-5" cy="5" r="18" />
              </g>
              <line x1="-40" y1="-27" x2="-14" y2="-6" stroke="#E23B3B" strokeWidth="1.5" />
              <line x1="15" y1="-38" x2="-12" y2="-9" stroke="#E23B3B" strokeWidth="1.5" />
              <line x1="42" y1="-12" x2="10" y2="1" stroke="#E23B3B" strokeWidth="1.5" />
              <line x1="-26" y1="22" x2="-13" y2="9" stroke="#E23B3B" strokeWidth="1.5" />
              <line x1="30" y1="27" x2="8" y2="12" stroke="#E23B3B" strokeWidth="1.5" />
              <circle cx="-5" cy="5" r="7" fill="#E23B3B" />
              <path d="M-60,55 Q0,45 60,55" stroke="#C9953D" strokeWidth="1.5" fill="none" strokeDasharray="4,3" />
              <text x="0" y="72" textAnchor="middle" fontSize="7" fill="#C9953D" fontFamily="monospace">DISTRIBUTED OBJECTIVE</text>
            </>
          )}
          {layer.number === 8 && (
            <> {/* PROVE - receipt/hash */}
              <rect x="-50" y="-60" width="100" height="120" fill="#12151A" stroke="#4FA875" strokeWidth="2" rx="4" />
              <rect x="-40" y="-50" width="80" height="10" fill="#4FA875" rx="2" />
              <rect x="-40" y="-35" width="60" height="6" fill="#A7ADB7" rx="1" opacity="0.5" />
              <rect x="-40" y="-25" width="80" height="6" fill="#A7ADB7" rx="1" opacity="0.3" />
              <rect x="-40" y="-15" width="50" height="6" fill="#A7ADB7" rx="1" opacity="0.5" />
              <rect x="-40" y="-5" width="70" height="6" fill="#A7ADB7" rx="1" opacity="0.3" />
              <rect x="-40" y="15" width="80" height="20" fill="none" stroke="#E23B3B" strokeWidth="1" rx="2" strokeDasharray="3,2" />
              <text x="0" y="25" textAnchor="middle" fontSize="7" fill="#E23B3B" fontFamily="monospace">BOUNDARY</text>
              <text x="0" y="55" textAnchor="middle" fontSize="8" fill="#4FA875" fontFamily="monospace">RECEIPT</text>
            </>
          )}
        </g>
      </svg>
    </div>
  );
}
