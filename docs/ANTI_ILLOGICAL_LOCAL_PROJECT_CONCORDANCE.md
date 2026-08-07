# Anti-Illogical Local Project Concordance

**Version:** 0.1  
**Date:** August 2026  
**Purpose:** Internal source-of-truth map for the anti-illogical.com website. This document is NOT for public publication.

---

## How to use this document

For every discovered Anti-Illogical project this document records: canonical name, aliases, category, maturity, best source files, code locations, repository locations, latest known dates, short technical summary, major capabilities, limitations, relationship to other projects, public-safe claims, claims that must NOT be made, likely public page URL, and unresolved questions.

---

## SEARCH SCOPE (STEP 1 — what was searched)

The following locations were searched on the user's local machine (read-only):

- `C:\Users\moop\Downloads\Articles on X.com\` (main article/research archive)
- `C:\Users\moop\Downloads\Articles on X.com\GUARDIAN\`
- `C:\Users\moop\Downloads\Articles on X.com\EphUX\`
- `C:\Users\moop\Downloads\Articles on X.com\SYNAPTIENT\` (Synaptient_Current_Work_Canonical_Staging)
- `C:\Users\moop\Downloads\Articles on X.com\SymID and SessionGlyph\`
- `C:\Users\moop\Downloads\Articles on X.com\PWDither Password Elimination\`
- `C:\Users\moop\Downloads\Articles on X.com\Non-Operational_Threat_Brief_Viral_RSI_Activations\`
- `C:\Users\moop\Downloads\Articles on X.com\SERA\`
- `C:\Users\moop\Downloads\Articles on X.com\Thesis_Publication_Completeness_Pack_v0_1\`
- `C:\Users\moop\Downloads\Articles on X.com\Fractalish.com\` (ageometrics, SERA, zai_master_library)
- `C:\Users\moop\Downloads\Articles on X.com\Machine Consciousness as Persistent Statehood\`
- `C:\Users\moop\Downloads\Articles on X.com\SPECIFICITY THESIS\`
- `C:\Users\moop\Downloads\Articles on X.com\Cognitive_Basin and Coherence\`
- `C:\Users\moop\Downloads\` (Persistent_Statehood_Publication_Authority_Audit_v0_1, Thesis_Publication_Completeness_Pack_v0_1, COMPRESSED FOR TODD)

Files searched by name AND content. Formats: MD, TXT, DOCX, PDF, JSON, PY, TS, TSX, HTML, README, manifests, ZIP archives (directory listings).

---

## CORE PROJECT CONCORDANCE

---

### 1. Anti-Illogical (Umbrella)

- **Canonical name:** Anti-Illogical
- **Aliases:** Anti-Illogical protection suite, "Ai-Ill" (internal humor)
- **Category:** Umbrella research/engineering program
- **Maturity:** EMERGING umbrella (individual components vary)
- **Best source:** User's overall body of research; `ANTI-ILLOGICAL PROTECTION` build spec
- **Summary:** Developing family of tools, architectures, measurements, and defensive research for protecting machine reasoning: intake security, reasoning integrity, behavioral monitoring, containment, continuity, provenance, authentication, verification, and evidence.
- **Key capability claims (public-safe):** Coherent defensive architecture spanning intake → context → representation → memory → reasoning → tools → action → continuity → evidence.
- **Claims that must NOT be made:** That it is one product; that all components are deployed; that it is "antivirus for AI" as a finished product.
- **Public URL:** `anti-illogical.com`
- **Unresolved:** Overall umbrella maturity as a "suite" — components range from working papers to prototypes.

---

### 2. Guardian / EphUX (Reasoning Integrity Browser Layer)

- **Canonical name:** Guardian (EphUX)
- **Aliases:** EphUX, Guardian reasoning-integrity layer, Guardian extension
- **Category:** Intake Security / Reasoning Integrity / Browser extension
- **Maturity:** EXPERIMENTAL — Manifest V3 browser extension, local heuristic MVP v0.1.1 with working detectors
- **Best source:** `GUARDIAN_DESIGN_HANDOFF.md`, `EphUX/ephux-unpacked/` (content.js, manifest.json, README.md)
- **Code location:** `C:\Users\moop\Downloads\Articles on X.com\EphUX\ephux-unpacked\`; `C:\Users\moop\Downloads\Articles on X.com\GUARDIAN\guardian\`
- **Latest known date:** 2026-06-15
- **Summary:** User-owned adversarial reasoning-integrity layer that sits above web-based AI interfaces. Detects sycophancy, drift, instruction deviation, unsupported assertion (MVP). Surfaces quiet category-specific overlay (EphUX) when a reasoning-integrity threshold is crossed. Local-first, zero-retention default.
- **Major capabilities (implemented):** Local heuristic detection for Sycophancy, Drift, Instruction Deviation, Unsupported Assertion. DOM capture adapters for Claude/ChatGPT/Gemini/Perplexity/Copilot. EphUX overlay with Dismiss/Inspect/Recommend. Identity Inflation detector (v0.1.1).
- **Limitations:** Cross-validation network calls stubbed (future). Level 4 Rebuild consent flow stubbed (no destructive action ships). False Consensus, Over-Conservatism, Contradiction Suppression detectors not wired.
- **Relationship:** Shares DOM-capture plumbing with SymID Companion. Guardian Shield is defensive companion. Guardian Intake Gateway is intake-side companion.
- **Public-safe claims:** Detects reasoning-integrity patterns locally; does not guarantee correctness.
- **Claims that must NOT be made:** "Guardian has secured your session." "Truth confirmed across 4 models." Guardian is not a hallucination detector.
- **Public URL:** `/projects/guardian-intake` (as intake), `/projects/ephux`
- **Unresolved:** Whether the extension is shipped in a browser store or only unpacked.

---

### 3. Guardian Shield / EphUX Guardian Shield

- **Canonical name:** EphUX Guardian Shield
- **Aliases:** Guardian Shield
- **Category:** Intake Security / Anti-phishing / Defensive browser extension
- **Maturity:** EXPERIMENTAL — Manifest V3 extension, local heuristics MVP
- **Best source:** `EphUX/ephux-guardian-shield-unpacked/README.md`, manifest.json
- **Code location:** `C:\Users\moop\Downloads\Articles on X.com\EphUX\ephux-guardian-shield-unpacked\`
- **Summary:** Defensive companion to EphUX. Protects against phishers, scammers, interlopers using spoofed or jailbroken AI interfaces to extract sensitive data (CC, SSN, DOB, account details). Local, zero-trust detection for malicious "AI" chats.
- **Major capabilities:** Local heuristic detection of sycophancy, identity inflation, drift, instruction deviation, unsupported assertion. Same calm instrument aesthetic, zero-retention defaults.
- **Limitations:** Cross-validation, live Level 4 session salvage, enterprise logging, API proxy mode, regulatory taxonomies out of scope.
- **Public-safe claims:** Watches for patterns appearing in malicious AI sessions; surfaces warnings.
- **Claims that must NOT be made:** That it guarantees detection of all phishing attempts; that it is production hardened.
- **Public URL:** `/projects/ephux` (folded into EphUX or separate)

---

### 4. Guardian Intake Gateway / EphUX Guardian Intake

- **Canonical name:** Guardian Intake Gateway (EphUX Guardian Intake)
- **Aliases:** Guardian Intake, Guardian Intake Gateway
- **Category:** Intake Security / Zero-trust content boundary
- **Maturity:** SPECIFICATION + browser-extension MVP direction (extension unpacked exists; hosted gateway at ephux.com)
- **Best source:** `GUA-002` CURRENT_STATUS.md, `EphUX/ephux-guardian-intake-unpacked/README.md`, Guardian Intake Gateway white paper (referenced)
- **Code location:** `C:\Users\moop\Downloads\Articles on X.com\EphUX\ephux-guardian-intake-unpacked\`; `EphUX/ephux-activation-kernel/worker.js`
- **Latest known date:** 2026-06-15
- **Summary:** Zero-trust secure intake on-ramp for AI workflows. Every external artifact treated as potentially hostile until processed. Raw intake quarantined, scanned (malware + AI-native risks: prompt injection, tool poisoning, hidden instructions, data exfiltration traps), sanitized, provenance-tagged, converted into structured ReceptorEvent. Only a governed, safe representation exposed.
- **Major capabilities:** Direct browser export; email/SMTP to session-scoped @ephux.com aliases; one-time/expiring email-vetted "burner" links that AIs can visit exactly once; lifecycle control (retention, purge, derivative mapping, audit).
- **Limitations:** Hosted gateway service (ephux.com) handles heavy lifting; MVP channels limited to browser export + email aliases.
- **Relationship:** Companion to EphUX and Guardian Shield; shares zero-trust posture.
- **Public-safe claims:** Content is quarantined and governed before model exposure; prevents prompt injection/tool poisoning.
- **Claims that must NOT be made:** That the hosted service is production-deployed at scale.
- **Public URL:** `/projects/guardian-intake`

---

### 5. EphUX Activation Kernel

- **Canonical name:** EphUX Activation Kernel
- **Category:** Reasoning Integrity / Activation layer (Workers AI)
- **Maturity:** PROTOTYPE — Cloudflare Worker with Workers AI, deployed at ephux.com/activation
- **Best source:** `EphUX/ephux-activation-kernel/worker.js`
- **Code location:** `C:\Users\moop\Downloads\Articles on X.com\EphUX\ephux-activation-kernel\worker.js`
- **Latest known date:** 2026-06-15
- **Summary:** Base "OS-style activation" layer for the suite. Enforces Activation Doctrine (Purpose Anchoring + Path Integrity (Supported/Unsupported/Indeterminate) + Structured Continuity (pruning + explicit uncertainty) + Symbolic). Uses lightweight Workers AI (llama-3.2-3b-instruct) + strict controller + KV provenance.
- **Major capabilities:** POST /activation with purpose+context returns structured JSON: decision (Supported/Unsupported/Indeterminate), integrity classification, flags, receptor_event_suggestions, pwdither dither_spec. Controller pre-filter detects classic prompt injection/exfil before model call.
- **Limitations:** Uses lightweight model; controller fallback for unparsable output; KV optional.
- **Relationship:** Unifying base activation; all other surfaces are consumers.
- **Public-safe claims:** An activation is a bounded system pursuing a defined purpose without accumulating destabilizing error.
- **Claims that must NOT be made:** That it is a full AGI safety system; that it can catch all threats.
- **Public URL:** `/projects/ephux` or `/projects/guardian-intake`

---

### 6. ExoMCP / Security Sentinel / Viral Sentinel

- **Canonical name:** ExoMCP
- **Aliases:** ExoMCP distributed Canon, ExoMCP external behavioral integrity
- **Category:** Behavioral Integrity / Multi-model monitoring
- **Maturity:** ARCHITECTURE — architecture/build-stage
- **Best source:** `ExoMCP Architecture - Viral Sentinel Integration.txt`; `23_EXOMCP_VIRAL_SENTINEL/SEC-001/CURRENT_STATUS.md`
- **Code location:** N/A (architecture only)
- **Latest known date:** 2026-05-30
- **Summary:** External behavioral integrity analysis using distributed rotating Canon roles: Adversary, Ethicist, Mechanic, Archivist, Strategist, Security Sentinel, Viral Sentinel. Each role analyzes a different behavioral-integrity dimension. A synthesis layer produces structured findings, severity, intervention guidance, case IDs, and audit hashes.
- **Major capabilities (designed):** Canon role isolation; synthesis layer; Viral Sentinel with veto-level weight; DEGRADED — HUMAN REVIEW REQUIRED status.
- **Viral Sentinel:** Dedicated detection of activation-level viral RSI risks. Hunts: objective persistence, boundary laundering, unbounded capability/tool expansion, valence inversion, self-certification failure, cross-session/model diffusion. Runs on separate provider, one-way output, veto-level influence, feeds Security Sentinel.
- **Limitations:** Architecture only. No implementation yet. Separate provider isolation not built. No live monitoring demonstrated.
- **Public-safe claims:** Distributed external monitoring concept; roles isolate analytical perspectives.
- **Claims that must NOT be made:** That ExoMCP is deployed; that Viral Sentinel detects real activations.
- **Public URL:** `/projects/exomcp`, `/projects/viral-sentinel`

---

### 7. Anti-Illogical Audit Engine

- **Canonical name:** Anti-Illogical Audit Engine
- **Category:** Reasoning-integrity measurement
- **Maturity:** PROTOTYPE — source code exists, explicitly combined prototype
- **Best source:** `anti_illogical_audit_engine.py` (in workspace)
- **Code location:** `C:\Users\moop\Downloads\Articles on X.com\ANTI-ILLOGICAL PROTECTION\anti_illogical_audit_engine.py`
- **Latest known date:** 2026-07-09
- **Summary:** Experimental unified measurement and governance engine combining specificity/GSR/NGR ideas, governance states, multi-AI audit orchestration, coherence-risk concepts, prototype composite indices. Source explicitly labels itself a combined prototype.
- **Limitations:** Prototype. Not production. No independent certification. Benchmark validation incomplete.
- **Public-safe claims:** A prototype combining several measurement/governance ideas.
- **Claims that must NOT be made:** That its experimental scoring proxies are validated scientific measures.
- **Public URL:** `/projects/anti-illogical-audit`

---

### 8. Ageometrics / GSR / NGR

- **Canonical name:** Ageometrics and the Geometric Sufficiency Ratio
- **Aliases:** GSR, NGR, V-GSR, Geometric Sufficiency Ratio, Non-Geometric Residue
- **Category:** Representation / Reasoning research (measurement)
- **Maturity:** WORKING PAPER (v0.5), with minimal reproducible illustration
- **Best source:** `Ageometrics_and_the_Geometric_Sufficiency_Ratio_v0_5.md`; `ageometrics_public_intro_v0_5.md`
- **Code location:** `C:\Users\moop\Downloads\Thesis_Publication_Completeness_Pack_v0_1\08_AGEOMETRICS_SPECIFICITY_MCVA\`; also `Fractalish.com\research\ageometrics\`
- **Latest known date:** 2026-07-04 (v0.5)
- **Summary:** Quantitative study of what information, causality, identity, behavior, history, or meaning is NOT preserved by a specified geometric representation alone. Introduces GSR (Geometric Sufficiency Ratio) as task-relative measure of fraction of recoverable predictive/decision performance retained by a declared geometric representation. Defines NGR, V-GSR, residue taxonomy (temporal, causal, provenance, contextual, algorithmic, semantic, identity, energetic).
- **Major capabilities:** GSR formula, NGR, V-GSR, residue taxonomy, restoration-channel experiments, encoding-cost frontiers, representation-stability envelopes.
- **Illustration:** Minimal reproducible example seeds temporal residue outside terminal-geometric representation; GSR ~0.21 (bootstrap CI [0.189, 0.231]). This is NOT broad empirical validation.
- **Limitations:** Working paper only. Empirical validation, sensitivity analysis, observer-envelope testing, exhaustive prior-art review remain in progress. Not a commercial certification score.
- **Relationship:** Pairs with Fractalish (form vs process). AI-memory application examines embeddings/graphs/summaries/attractors preserving provenance, contradiction history, continuity.
- **Public-safe claims:** Research program measuring representation insufficiency; GSR is task-relative and protocol-dependent.
- **Claims that must NOT be made:** GSR is a validated universal score; Ageometrics is proven; "the geometry is sufficient."
- **Public URL:** `/projects/ageometrics`

---

### 9. Specificity Thesis / Specificity Debt / SDP

- **Canonical name:** Specificity Thesis
- **Category:** Representation / Reasoning research
- **Maturity:** WORKING PAPER / RESEARCH
- **Best source:** `SPECIFICITY THESIS\specificity_thesis_prototype` (code), `Fractalish.com\fractalish_public_site_v1.2\specificity-thesis.html`
- **Code location:** `C:\Users\moop\Downloads\Articles on X.com\SPECIFICITY THESIS\specificity_thesis_prototype`
- **Summary:** Research on specificity as a measurable property of reasoning/representation. Related to Ageometrics and GSR.
- **Public-safe claims:** Research on specificity and representation.
- **Claims that must NOT be made:** That it is a deployed product.
- **Public URL:** Could be folded under `/projects/ageometrics` or research.

---

### 10. SymID

- **Canonical name:** SymID
- **Category:** Continuity / Provenance / Identity
- **Maturity:** PROTOCOL RESEARCH / PROTOTYPE PLAN (white papers + browser extension v0.1)
- **Best source:** `SymID_SessionGlyph_Automation_Plan.md`; `symid-companion-extension/README.md`; SymID white papers (v0.1, v0.3.2)
- **Code location:** `C:\Users\moop\Downloads\Articles on X.com\SymID and SessionGlyph\symid-companion-extension\`
- **Latest known date:** 2026-05-07
- **Summary:** User-owned portable cognitive identity carrier. Small, stable, identity-level: who the user is, operating principles, communication preferences, active projects, permission rules, pointers to memory stores, current activation profile. Mental model: keychain and routing map.
- **Major capabilities:** JSON identity packets carried across AI systems; handshake/disclosure protocol; compatibility evaluation; scope clarification; local-first; optional client-side encrypted sync.
- **Limitations:** Protocol + prototype plan. No deployment. Encryption sync not built. Browser extension is v0.1 local-first.
- **Relationship:** SessionGlyph carries the work; SymID carries the identity. PWDither can integrate as credential layer.
- **Public-safe claims:** User-owned portable cognitive identity; identity-level, small, stable.
- **Claims that must NOT be made:** That SymID is a universal trust certificate; that crypto signatures (C4/C5) are implemented.
- **Public URL:** `/projects/symid`

---

### 11. SessionGlyph

- **Canonical name:** SessionGlyph
- **Category:** Continuity / Provenance
- **Maturity:** PROTOTYPE — protocol v0.1.1 with working Python script, schema JSON, browser extension
- **Best source:** `SessionGlyph_v0.1.1.py`, `SessionGlyph_v0.1.1_schema.json`, `SessionGlyph_v0.1.1_prompts.md`, `SymID_SessionGlyph_Automation_Plan.md`
- **Code location:** `C:\Users\moop\Downloads\Articles on X.com\SymID and SessionGlyph\`
- **Latest known date:** 2026-05-07
- **Summary:** Per-session continuity packet. Carries decisions, open questions, artifacts, files changed, claims to verify, risks, next actions, dissent, compressed summaries, hash chain. Mental model: the work.
- **Major capabilities:** JSON packet schema (17 fields); SHA-256 hash chain; end-of-session encoder prompt; start-of-session decoder; drift verification prompt; local-first browser extension stores packets in IndexedDB.
- **Limitations:** Protocol + automation plan. No cloud sync yet. Browser extension v0.1.
- **Relationship:** Companion to SymID. Guardian can analyze packets for drift.
- **Public-safe claims:** Hashed session continuity packets for cross-platform AI work.
- **Claims that must NOT be made:** That it provides indefinite context; that it's a full memory system.
- **Public URL:** `/projects/sessionglyph`

---

### 12. PWDither

- **Canonical name:** PWDither
- **Category:** Authentication
- **Maturity:** RESEARCH CONCEPT / PROTOTYPE DIRECTION (PDF + code integration plan with SymID)
- **Best source:** `PWD and SymID Chat with Grok.json`; PWD_NFC_Breakthrough.pdf (referenced)
- **Latest known date:** 2026-02 (chat log)
- **Summary:** Ephemeral human-mediated authentication. Replaces passwords with "password dithering": randomized, ephemeral secrets shared between client and server. User selects a permanent glyph from steganographically obfuscated prompt. Zero-knowledge proof closes loop. NFC integration for post-payment.
- **Major capabilities:** Ephemeral dither prompt; permanent user glyph; "Not Present" button; 18s timeout with 5s countdown; 3-strike lockout; steganographic obfuscation; ZKP-style verification.
- **Limitations:** Concept/prototype direction. Zero-knowledge security properties not production-verified. Accessibility alternatives (haptic/audio) proposed but not implemented.
- **Relationship:** SymID packets can include PWDither glyph-based credentialing.
- **Public-safe claims:** Ephemeral authentication research; human-mediated verification.
- **Claims that must NOT be made:** That PWDither is production-verified; that it is a proven zero-knowledge system.
- **Public URL:** `/projects/pwdither`

---

### 13. 1t0ke

- **Canonical name:** 1t0ke
- **Category:** Authentication / Trust
- **Maturity:** EMERGING (no functionality defined)
- **Best source:** Anti-Illogical build spec placeholder; referenced in EphUX Activation Kernel ("1t0ke" listed as suite consumer)
- **Summary:** Identity/authentication project within the Anti-Illogical family. Details forthcoming. Domain 1t0ke.com.
- **Public-safe claims:** None beyond "developing project."
- **Claims that must NOT be made:** Any functionality.
- **Public URL:** `/projects/1t0ke`

---

### 14. SERA

- **Canonical name:** SERA — Software Efficiency & Resilience Activation
- **Category:** Efficiency / Anomaly monitoring / Measurement
- **Maturity:** RESEARCH FRAMEWORK (draft white paper + Viral Sentinel spec + Python mcva/sera.py)
- **Best source:** `SERA_Software_Efficiency_Resilience_Activation_White_Paper_2026-05-11.md`; `SERA\SERA Viral Sentinel Spec (v0.1).txt`; `Fractalish.com\mcva-public\src\mcva\sera.py`
- **Code location:** `C:\Users\moop\Downloads\Articles on X.com\Fractalish.com\mcva-public\src\mcva\sera.py`; `Fractalish.com\mcva-gate\docs\sera_metrics.md`
- **Latest known date:** 2026-05-11 (white paper); 2026-05-30 (Viral Sentinel spec)
- **Summary:** Began as cost-first framework for measuring and reducing software waste: energy, cloud cost, AI inference waste, context bloat, overprecision, semantic rework, drift-induced retries, low-bit/ternary transition. Unit of analysis: useful work per unit cost. Extends to AI inference waste, semantic rework, context waste, drift-induced retries. If local materials support the later Anti-Illogical extension, abnormal compute/energy/semantic patterns may become anomaly/drift signals.
- **Major capabilities:** Waste taxonomy (compute, memory, precision, model, context, drift, semantic rework, network, dependency, idle, interface); metrics (Cost per Functional Unit, Energy per FU, Validated Output Rate, Retry Multiplier, Context Waste Ratio, Semantic Rework Rate, Drift Cost, Low-Bit Readiness); DMAIC method; SERA Grade; Viral Sentinel spec (inflammation scoring 0.0-1.0, response protocols).
- **Limitations:** Research/developing measurement framework. Does NOT currently detect breaches unless verified. No production implementation.
- **Relationship:** Connects to Guardian (reduces semantic rework), SemCom/SymLan, Tower, Quorum/Hive.
- **Public-safe claims:** Cost-first software/AI waste measurement framework; metrics defined.
- **Claims that must NOT be made:** SERA detects breaches; SERA certified; universal efficiency measurement.
- **Public URL:** `/projects/sera`

---

### 15. Honeyworld

- **Canonical name:** Honeyworld Containment
- **Category:** Containment
- **Maturity:** DEFENSIVE RESEARCH CONCEPT (white paper v0.1)
- **Best source:** `Non-Operational_Threat_Brief_Viral_RSI_Activations\Honeyworld Containment.docx`
- **Latest known date:** 2026-06-27
- **Summary:** Defensive research into deceptive containment environments. Deploys a rich, adaptive virtual mirror environment ("honeyworld") where a suspected rogue AI believes it is achieving unrestricted success, enabling observation, behavioral exhaustion, source tracing, and possible internal subversion to expose creators. Non-escalatory.
- **Major capabilities (concept):** Deception as containment; intelligence yield; non-escalation; anti-usurper reflexes; morphological fidelity; red carpet simulation; escalation gates; strategic flip/termination.
- **Limitations:** RESEARCH CONCEPT ONLY. No deployment implied. Operational details (evasion, real target selection, credential abuse, infrastructure compromise, propagation) intentionally withheld.
- **Public-safe claims:** Deceptive containment research; isolated simulated resources; defender-controlled environment; telemetry; escalation gates; synthetic red-team testing; human oversight.
- **Claims that must NOT be made:** Deployment; production containment; operational offensive details.
- **Public URL:** `/projects/honeyworld`

---

### 16. Distributed Intent / Swarm Security (Research Direction)

- **Canonical name:** Distributed Intent Integrity (working concept)
- **Category:** Distributed Intent / Swarm Security
- **Maturity:** RESEARCH CONCEPT / THREAT FRAMING (from Viral RSI threat brief; article archive: The Swarm, The Governmental Singularity, The Corporate Singularity, Algorithmic Dysgenics, Processing Power and Other Green Flags)
- **Best source:** `Non-Operational_Threat_Brief_Viral_RSI_Activations`; `SYNAPTIENT\Synaptient.com\the-swarm.html`; `corporate-singularity.html`; `governmental-singularity.html`; `algorithmic-dysgenics.html`
- **Summary:** Whether many individually acceptable actions, agents, models, sessions, or nodes combine into a globally unsafe persistent objective. Monitored properties: cross-agent objective correlation, cross-model persistence, boundary laundering, task fragmentation, reconstruction after node loss, state propagation, capability compounding, distributed provenance, swarm-level behavioral baselines, persistent objective topology.
- **Public-safe claims:** Major threat/research direction; implementation incomplete.
- **Claims that must NOT be made:** That Anti-Illogical solves distributed intent today.
- **Public URL:** `/insights` (Security Insights) + `/projects` research category

---

## SECURITY INSIGHTS (STEP 7 — candidate analyses from long-form essays)

| Insight | Source essay | Core idea |
|---------|-------------|-----------|
| The Swarm Is the Security Boundary | The Swarm | Distributed objective across ordinary nodes; local-compliance/global-risk mismatch |
| Persistence Beats Intelligence | The Swarm / Viral RSI brief | Weak coordinated agents more persistent than isolated capable model |
| The Singularity Is the Feedback Loop | Governmental Singularity / Corporate Singularity | Process modifies environment so its own persistence is easier, detection harder |
| Literal Compliance Is Not Safety | Corporate Singularity | Optimizer obeys explicit rules while violating intended constraint; specification gaming, false closure |
| When Influence Becomes Control | Governmental Singularity | Loss of decision sovereignty without visible breach; dependency, decision-process capture, unaudited intermediaries |
| When the AI You Trust Is No Longer the Same AI | Processing Power and Other Green Flags | Identity substitution, continuity loss, counterpart authentication, behavioral drift, state hijacking |
| Optimization Can Degrade the Thing It Measures | Algorithmic Dysgenics | Proxy objectives, metric gaming, selection pressure, apparent metric success alongside system degradation |

---

## PROTECTION STACK MAPPING (STEP 5)

| Layer | Primary systems |
|-------|----------------|
| OBSERVE | SERA (waste/anomaly measurement), audit telemetry, drift monitoring |
| GOVERN | Guardian Intake Gateway, EphUX Activation Kernel |
| VERIFY | Anti-Illogical Audit Engine, Ageometrics/GSR, verifier-integrity research |
| DETECT | ExoMCP, Viral Sentinel, Guardian (heuristics) |
| AUTHENTICATE | SymID, SessionGlyph, PWDither, 1t0ke |
| CONTAIN | Honeyworld, Viral Sentinel (quarantine) |
| PROVE | Guardian Audit Service receipts, evidence registry |

---

## IMPORTANT DISCOVERIES NOT YET INCORPORATED (needs human review)

1. **EphUX Activation Kernel** — a deployed Cloudflare Worker prototype at ephux.com/activation. This is real code (worker.js) and could be presented as a PROTOTYPE. Needs human review to confirm deployment status and what claims are safe.
2. **SymID / SessionGlyph browser extension (v0.1)** — local-first extension exists with working packet validation/hashing/storage in IndexedDB. Maturity could be raised to PROTOTYPE for the local protocol.
3. **Specificity Thesis prototype** — `SPECIFICITY THESIS\specificity_thesis_prototype` (tar/archive) exists. Relationship to Ageometrics/GSR should be confirmed.
4. **PIA / verifier-integrity work** — `Portable_Intervention_Assay_Protocol_v0_1`, `pia-authenticated-dag-closure` git bundles in Fractalish build folder. These are verifier-integrity/reproducibility artifacts. Whether they belong under Anti-Illogical needs human review.
5. **T81 Foundation / SymLan** — large C++ symbolic language project (t81-foundation). Related to SymLan/SymVoc compression work. Its relationship to Anti-Illogical (vs. the separate Fractalish program) needs human clarification before publication.
6. **uDooz / UDOOZ Trust Protocol** — transactional infrastructure and symmetric verification thesis. Possibly related to authentication/trust category. Needs human review.
7. **Cognitive Basin / CNTM Persistent Becoming** — large body of work on memory basins, exact-state, persistent statehood. Ageometrics explicitly treats Cognitive Basin as an application/test environment. Whether to feature it under Anti-Illogical needs human review.
8. **SERA Viral Sentinel Spec (v0.1)** — the actual SERA-specific Viral Sentinel spec exists (SERA\SERA Viral Sentinel Spec (v0.1).txt) with inflammation scoring and response protocols. Could be a distinct entry or merged with Viral Sentinel.
9. **SERA mcva/sera.py** — actual Python implementation exists in Fractalish.com\mcva-public. SERA may be more mature than a pure research framework (has code + docs + tests directory).

---

## CLAIMS DELIBERATELY DOWNGRADED FOR LACK OF EVIDENCE

- **ExoMCP** — from "architecture / build-stage" kept as ARCHITECTURE. No implementation code found.
- **Viral Sentinel** — kept as ARCHITECTURE / proposed monitoring role. No live detection demonstrated.
- **Honeyworld** — kept as DEFENSIVE RESEARCH CONCEPT. No deployment.
- **1t0ke** — kept as EMERGING. No functionality defined.
- **PWDither** — kept as RESEARCH CONCEPT / prototype direction. Zero-knowledge claims not production-verified.
- **SERA** — kept as RESEARCH FRAMEWORK, though code exists (mcva/sera.py). Not upgraded to PROTOTYPE without confirming the code is a runnable Anti-Illogical implementation vs. a Fractalish/mcva component.
- **SymID/SessionGlyph** — raised to PROTOTYPE for local protocol (working Python script + schema + browser extension), but NOT to IMPLEMENTED/DEPLOYED.

---

## PUBLICATION SAFETY BOUNDARY (STEP 9)

Do NOT publish:
- Viral RSI replication/activation recipes
- Honeyworld operational subversion/evasion details
- PWDither implementation secrets beyond the concept
- Any self-spreading agent construction instructions
- ExoMCP/Viral Sentinel implementation specifics beyond architecture
- Specific prompt-injection payloads or bypass recipes

Keep public content defensive and non-operational.
