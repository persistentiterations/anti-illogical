# Anti-Illogical Website

Public umbrella site for the Anti-Illogical family of AI reasoning-integrity and cognitive-security technologies.

## Tech Stack

- **Framework**: Next.js 14 (App Router) with static export
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter (sans), JetBrains Mono (monospace)
- **Deployment**: Static assets (deployable to any static host)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page
│   ├── not-found.tsx      # 404 page
│   ├── stack/             # Protection Stack page
│   ├── projects/          # Projects index + dynamic project pages
│   ├── insights/          # Security Insights page
│   ├── research/          # Research archive
│   ├── threats/           # Cognitive attack surface taxonomy
│   ├── evidence/          # Evidence registry with verification boundaries
│   └── about/             # About page
├── components/
│   ├── ui/                # Design system primitives (Button, Card, Badge, Slash)
│   ├── layout/            # Header, Footer, Layout wrapper
│   ├── home/              # Home page sections
│   ├── projects/          # Project detail template
│   └── ...                # Other page-specific components
├── data/
│   ├── projects.ts        # Project registry (single source of truth)
│   └── evidence.ts        # Evidence registry with verification boundaries
├── lib/
│   └── navigation.ts      # Navigation and footer link config
└── styles/
    └── globals.css        # Tailwind imports + design tokens

docs/
├── ANTI_ILLOGICAL_LOCAL_PROJECT_CONCORDANCE.md  # Internal project/source map (not published)
└── editor-notes/          # Archived internal editor notes removed from public pages
```

## Design System

### Colors (CSS Custom Properties / Tailwind config)

| Token | Hex | Usage |
|-------|-----|-------|
| `--background` | `#0B0D10` | Page background |
| `--raised-dark` | `#12151A` | Card backgrounds |
| `--near-white` | `#F4F2ED` | Primary text |
| `--muted-text` | `#A7ADB7` | Secondary text |
| `--border` | `#292D34` | Borders, dividers |
| `--primary-red` | `#E23B3B` | **The slash**, CTAs, risk, boundaries |
| `--dark-red` | `#A82828` | Hover states for red |
| `--evidence-green` | `#4FA875` | Verified evidence, positive indicators |
| `--caution-amber` | `#C9953D` | Warnings, partial status |
| `--neutral-blue` | `#668AB5` | Sparingly, informational |

### The Red Slash

The `/` character in **A/I** is the defining brand element. It must be red (`#E23B3B`) wherever technically practical.

Usage:
- Logo: `A/I`
- Section dividers: `OBSERVE / GOVERN / VERIFY`
- Card headers: `GUARDIAN / INTAKE`
- Pipeline stages: `RAW INTAKE / QUARANTINE / ANALYSIS`

Red should **only** mean: interruption, boundary, HOLD, risk, invalid path, containment. Never decorative.

### Typography

- **Sans**: Inter (UI, headings, body)
- **Mono**: JetBrains Mono (hashes, code, state labels, schemas, evidence metadata)

### Spacing & Radius

- Card radius: 12px (`rounded-card`)
- Moderate shadows, prefer borders and contrast

## Content Model

All project and evidence content lives in typed data files:

### `src/data/projects.ts`

```typescript
type ProjectStatus = 
  | "implemented" | "prototype" | "experimental" 
  | "architecture" | "specification" | "working-paper" 
  | "research-concept" | "emerging" | "superseded";

type Project = {
  slug: string;
  name: string;
  shortName?: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  problem: string;
  approach: string;
  currentEvidence: string[];
  limitations: string[];        // Mandatory: "What it does not prove"
  relatedProjects: string[];    // Slugs of related projects
  sourceArtifacts: string[];    // Source document names
  publicUrl?: string;
};
```

### `src/data/evidence.ts`

```typescript
type EvidenceStatus = 
  | "verified" | "partial" | "prototype" | "local-only" 
  | "specification" | "architecture" | "working-paper" 
  | "research-concept" | "research" | "not-tested" | "superseded";

type EvidenceRecord = {
  id: string;
  project: string;              // Project slug
  capability: string;           // Specific claim being evidenced
  status: EvidenceStatus;
  artifact?: string;
  version?: string;
  commit?: string;
  sha256?: string;
  environment?: string;
  result: string;
  verificationBoundary: string; // MANDATORY: "What this result does not establish"
  date?: string;
};
```

**Never use generic marketing terms**: "secure", "military-grade", "unhackable", "guaranteed" — unless a narrowly defined external standard genuinely supports it.

## Adding a New Project

1. Add entry to `src/data/projects.ts` array
2. Add evidence records to `src/data/evidence.ts` (if any)
3. Project page at `/projects/[slug]` generates automatically
4. Appears in `/projects` index and `/stack` layers (if referenced)

## Adding a New Evidence Record

1. Add to `src/data/evidence.ts` array
2. Include **verificationBoundary** — what the result does NOT establish
3. Appears in `/evidence` registry and project detail pages

## Maturity Labels (Project Status)

| Status | Badge Color | Meaning |
|--------|-------------|---------|
| IMPLEMENTED | Green | Production capability with deployment evidence |
| PROTOTYPE | Blue | Working implementation, not production-hardened |
| EXPERIMENTAL | Amber | Early implementation, high uncertainty |
| ARCHITECTURE | Red | Design complete, not implemented |
| SPECIFICATION | Muted | Written spec only |
| WORKING PAPER | Blue | Research paper, not implementation |
| RESEARCH CONCEPT | Red | Hypothesis/framework only |
| EMERGING | Amber | Project identified, details forthcoming |
| SUPERSEDED | Muted | Replaced by newer work |

## Evidence Status Labels

| Status | Badge Color | Meaning |
|--------|-------------|---------|
| VERIFIED | Green | Evidence directly supports the specific claim |
| PARTIAL | Blue | Some components demonstrated; full claim unsupported |
| PROTOTYPE | Blue | Working implementation exists but production capability not established |
| LOCAL ONLY | Amber | Demonstrated locally; deployment not established |
| SPECIFICATION | Red | Design exists without implementation evidence |
| ARCHITECTURE | Red | Architecture defined, not implemented |
| WORKING PAPER | Blue | Research paper without implementation |
| RESEARCH CONCEPT | Red | Hypothesis/framework only |
| RESEARCH | Red | Study/framework, no implementation |
| NOT YET TESTED | Muted | No evidence gathered |
| SUPERSEDED | Muted | Replaced by newer evidence |

## Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with hero, defense strip, problem, principles, featured systems |
| `/stack` | Protection stack (OBSERVE → PROVE, incl. DISTRIBUTED INTENT) |
| `/projects` | Filterable project index |
| `/projects/[slug]` | Project detail template (evidence, limitations, related) |
| `/insights` | Security Insights (short analyses from long-form research) |
| `/research` | Categorized research archive |
| `/threats` | Cognitive attack surface taxonomy (non-operational) |
| `/evidence` | Filterable evidence registry with verification boundaries |
| `/about` | Mission, focus areas, working principles |

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Development server (localhost:3000)
npm run build        # Production build + static export to /out
npm run start        # Preview production build
npm run lint         # Run ESLint
```

## Deployment

The `npm run build` command generates a complete static site in the `/out` directory. Deploy this folder to any static hosting:

- Cloudflare Pages
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any web server

No server-side runtime required.

## Accessibility

- Semantic HTML landmarks (`<header>`, `<main>`, `<nav>`, `<section>`, `<footer>`)
- Keyboard navigation with visible focus (`focus-visible-ring`)
- Sufficient contrast ratios (WCAG 2.2 AA target)
- `prefers-reduced-motion` respected (animations disabled)
- No information encoded only by color (status badges include text)
- Architecture diagrams have text equivalents (`aria-label`, descriptive text)
- Status badges contain text, not only color

## Publication Safety

The site follows the Non-Operational Threat Brief discipline:

- **No** activation recipes, exploit chains, bypass procedures
- **No** persistence methods, credential access, sandbox escape
- **No** target-selection logic, operational abuse instructions
- Honeyworld content remains architectural/defensive only
- Evidence page mandates verification boundaries for every claim

## Brand Guidelines

1. **A/I** with red slash — never a shield, padlock, circuit board, or green code
2. Red slash = intervention/boundary — never decorative
3. "Security for systems that can be wrong in convincing ways" — core thesis
4. "NO GREEN CHECKMARK WITHOUT A STATED VERIFICATION BOUNDARY" — central behavior
5. Distinguish prototype from production at every touchpoint
6. Prefer evidence over adjectives

## License

Proprietary — Anti-Illogical research program.