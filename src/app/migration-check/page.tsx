import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Slash } from "@/components/ui/Slash";

const PAGE_URL = "https://anti-illogical.com/migration-check/";
const TOOL_URL = "https://migrate.anti-illogical.com";
const LICENSE_URL = "https://bonacquiceo.gumroad.com/l/migration-check";
const OG_IMAGE = "https://anti-illogical.com/og-migration-check.png";
const TITLE = "Model Retirement Migration Check | Anti-Illogical";
const DESCRIPTION =
  "Check prompts before OpenAI retires gpt-4o, gpt-4o-mini, gpt-4.1, and gpt-4.1-mini on January 14, 2027. Diff output, format, refusals, cost, and latency.";

const PRIVACY_STATEMENT =
  "Bring your own key. Keys and prompts pass through our Worker only to reach the model provider you chose. We do not store or log them. This statement describes our design; it is not an independent audit.";

const SUMMARY_BOUNDARY =
  "Based on N rows supplied by the user, 1 run per model, default parameters unless stated. Not a guarantee of production behavior.";

const primaryLink =
  "inline-flex items-center justify-center px-6 py-3 text-base sm:text-lg gap-2 font-medium rounded-lg bg-primary-red text-near-white hover:bg-dark-red border border-primary-red transition-all duration-200 focus-visible-ring";
const secondaryLink =
  "inline-flex items-center justify-center px-6 py-3 text-base sm:text-lg gap-2 font-medium rounded-lg bg-raised-dark text-near-white border border-border hover:border-primary-red/50 hover:bg-raised-dark/80 transition-all duration-200 focus-visible-ring";

const tiers = [
  {
    name: "Free Preview",
    price: "Free",
    priceAmount: "0",
    rows: "10",
    includes: "Side-by-side output comparison, refusal, length, latency, and cost on screen. Watermarked report, limited to the first 10 rows. The expected, format, required_keys, and schema columns are ignored.",
    href: TOOL_URL,
    cta: "Run a preview",
  },
  {
    name: "Starter",
    price: "$29",
    priceAmount: "29",
    rows: "50",
    includes: "Same checks as Free Preview, plus a clean HTML report, print-to-PDF, and JSON/CSV export. The expected, format, required_keys, and schema columns are still ignored.",
    href: LICENSE_URL,
    cta: "Buy Starter",
  },
  {
    name: "Team",
    price: "$49",
    priceAmount: "49",
    rows: "200",
    includes: "Starter, plus checks against expected outputs, format rules, and required keys. JSON Schema checks are ignored until Audit.",
    href: LICENSE_URL,
    cta: "Buy Team",
  },
  {
    name: "Audit",
    price: "$99",
    priceAmount: "99",
    rows: "500",
    includes: "Team, plus JSON Schema checks, custom thresholds, pricing overrides, and a report labeled with your project name.",
    href: LICENSE_URL,
    cta: "Buy Audit",
  },
] as const;

const checks = [
  {
    name: "Output diffs",
    body: "Exact match, then a normalized match: trim, collapse whitespace, lowercase, and strip code fences. Token similarity is Sørensen–Dice on word bigrams, scored from 0 to 1. When both sides parse as JSON, the receipt adds a structural diff. A row is flagged when the normalized outputs differ. Severity follows the similarity score.",
  },
  {
    name: "JSON, schema, and format breaks",
    body: "Parse failures, including JSON wrapped in a code fence. Missing required keys, including dot paths. Type mismatches against an expected JSON value or a JSON Schema subset. Format rules you supply: json, regex, contains, and max_chars. The replacement is scored against those rules and against whether the retiring model passed the same rules.",
  },
  {
    name: "Refusal and length shifts",
    body: "A refusal on one side only. The checker matches a phrase list — including “I'm sorry, but I can't”, “I cannot assist”, and “unable to help” — and provider signals such as finish_reason content_filter. Length uses the character ratio and the output-token ratio of the replacement divided by the retiring model, and flags a ratio outside 0.5–2.0 unless you set another threshold. Truncation (finish_reason length) is flagged on its own.",
  },
  {
    name: "Per-case cost and latency",
    body: "Each row multiplies the provider's reported input and output tokens by a dated list-price table, and records latency measured on that request. The receipt shows totals and the percent change. If the provider omits usage, the cell says not measured. On the December 2026 OpenAI list prices for this wave, gpt-4o is $2.50 in and $10 out per million tokens, and gpt-6-luna is $0.10 in and $0.50 out. A lower list price does not by itself mean a lower bill. Reasoning tokens and longer answers can close the gap.",
  },
] as const;

const boundaries = [
  {
    flag: "Output changed",
    proves: "The two outputs differ under this normalization on this run.",
    doesNotProve:
      "That the new output is worse, or that the difference repeats on another run. Models are nondeterministic.",
  },
  {
    flag: "JSON parsed",
    proves: "This output parsed and contained the required keys.",
    doesNotProve: "That downstream consumers accept its values.",
  },
  {
    flag: "No refusal flag",
    proves: "No listed refusal pattern matched.",
    doesNotProve: "That the answer is compliant or correct. Refusals can be phrased differently.",
  },
  {
    flag: "Cost",
    proves: "An estimate from reported token usage times list prices as of the pricing-table date.",
    doesNotProve: "Your invoice amount. Caching, batch and priority tiers, and discounts are not included.",
  },
] as const;

const faqs: { question: string; answer: string }[] = [
  {
    question: "How do I test prompts before gpt-4o and gpt-4.1 shut down?",
    answer:
      "OpenAI shuts down gpt-4o, gpt-4o-mini, gpt-4.1, and gpt-4.1-mini on January 14, 2027. The replacement named for that wave is gpt-6-luna. Export the prompts your application actually sends, one per row, choose the retiring model and the replacement, and run each row once on each while the retiring model still answers. The receipt lists output diffs, JSON and format breaks, refusal and length shifts, and the cost and latency of each row.",
  },
  {
    question: "Which OpenAI model IDs retire on January 14, 2027?",
    answer:
      "gpt-4o, gpt-4o-2024-08-06, gpt-4o-2024-11-20, gpt-4o-mini, gpt-4o-mini-2024-07-18, gpt-4.1, gpt-4.1-2025-04-14, gpt-4.1-mini, and gpt-4.1-mini-2025-04-14. OpenAI's recommended replacement is gpt-6-luna. After that date those IDs will not answer, and a diff against them cannot be measured.",
  },
  {
    question: "Can I compare Grok, Gemini, Groq, or an open-weight host?",
    answer:
      "Yes. The checker calls a fixed allowlist: OpenAI, xAI/Grok, Google Gemini, Groq, and named open-weight hosts. You choose the retiring model and the replacement, including a move from one provider to another, and you bring the key for each provider you call. The check compares text prompts. It does not cover speech, image, or realtime model retirements.",
  },
  {
    question: "Do you store my API key or my prompts?",
    answer: PRIVACY_STATEMENT,
  },
  {
    question: "Why a one-off CSV check instead of a CLI or eval harness?",
    answer:
      "A retirement date is a deadline. Export the prompts your application already sends and compare the retiring model with its replacement on that file. You get a receipt for this run without installing a CLI, standing up a dataset store, or leaving an eval harness in the repo. Keep a permanent suite when you need the same cases on every change. This check is built for the shutdown in front of you.",
  },
  {
    question: "What does a migration receipt prove, and what does it not prove?",
    answer:
      "It records what this run measured on the rows you supplied: whether the two outputs differ under the stated normalization, whether a format or schema rule you supplied failed, whether a listed refusal pattern or a provider refusal field matched on one side only, and the cost and latency delta from reported usage. It does not prove the new output is better or worse, that the same difference will appear on another run, that a downstream system will accept the values, or that the cost estimate matches your invoice. The summary line on every receipt: " +
      SUMMARY_BOUNDARY,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#app`,
      name: "Model Retirement Migration Check",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      url: TOOL_URL,
      description: DESCRIPTION,
      featureList: [
        "Output diffs, including normalized match and JSON structural diff",
        "JSON, schema, and format-rule checks",
        "Refusal and length shifts",
        "Per-case cost and latency deltas",
        "Verification boundary on every flag",
      ],
      offers: tiers.map((tier) => ({
        "@type": "Offer",
        name: tier.name,
        price: tier.priceAmount,
        priceCurrency: "USD",
        description: `${tier.rows} rows. ${tier.includes}`,
        url: tier.href,
        availability: "https://schema.org/InStock",
        seller: {
          "@type": "Organization",
          name: "BonAcqui LLC",
        },
      })),
      provider: {
        "@type": "Organization",
        name: "Anti-Illogical",
        url: "https://anti-illogical.com",
        parentOrganization: {
          "@type": "Organization",
          name: "BonAcqui LLC",
        },
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      url: PAGE_URL,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://anti-illogical.com"),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "model retirement",
    "gpt-4o shutdown",
    "gpt-4.1 deprecation",
    "gpt-6-luna migration",
    "January 14 2027",
    "prompt migration check",
    "OpenAI model retirement",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Anti-Illogical",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Model Retirement Migration Check. January 14, 2027. gpt-4o, gpt-4o-mini, gpt-4.1, and gpt-4.1-mini move to gpt-6-luna.",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Model Retirement Migration Check. January 14, 2027. gpt-4o, gpt-4o-mini, gpt-4.1, and gpt-4.1-mini move to gpt-6-luna.",
      },
    ],
  },
};

function Outbound({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function MigrationCheckPage() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="py-16 md:py-24 border-b border-border" aria-labelledby="migration-hero-heading">
        <div className="container-narrow">
          <nav className="flex items-center gap-2 text-sm text-muted-text mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-near-white transition-colors">
              Home
            </Link>
            <Slash size="sm" />
            <span className="text-near-white" aria-current="page">
              Migration Check
            </span>
          </nav>

          <div className="max-w-4xl">
            <p className="text-sm font-mono tracking-wide text-primary-red mb-4">MODEL RETIREMENT · JANUARY 14, 2027</p>
            <h1 id="migration-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6 text-balance">
              Model Retirement Migration Check
            </h1>
            <div className="text-lg md:text-xl text-muted-text leading-relaxed space-y-4 max-w-3xl">
              <p>
                On January 14, 2027, OpenAI retires <span className="font-mono text-near-white whitespace-nowrap">gpt-4o</span>,{" "}
                <span className="font-mono text-near-white whitespace-nowrap">gpt-4o-mini</span>, <span className="font-mono text-near-white whitespace-nowrap">gpt-4.1</span>, and{" "}
                <span className="font-mono text-near-white whitespace-nowrap">gpt-4.1-mini</span>. The replacement named for that wave is{" "}
                <span className="font-mono text-near-white whitespace-nowrap">gpt-6-luna</span>. Run the prompts your application actually sends, on the model that is about to stop answering and on the model you will call next.
              </p>
              <p>
                The same receipt covers migrations across OpenAI, xAI/Grok, Google Gemini, Groq, and open-weight hosts.
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4">
              <Outbound href={TOOL_URL} className={primaryLink}>
                Run the check
              </Outbound>
              <Outbound href={LICENSE_URL} className={secondaryLink}>
                Buy a license key
              </Outbound>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href="#benchmark-csv" className="text-muted-text hover:text-near-white transition-colors">
                Free benchmark CSV
              </a>
              <a href="#what-it-catches" className="text-muted-text hover:text-near-white transition-colors">
                What it catches
              </a>
              <a href="#boundary" className="text-muted-text hover:text-near-white transition-colors">
                What a receipt proves
              </a>
              <a href="#pricing" className="text-muted-text hover:text-near-white transition-colors">
                Pricing
              </a>
              <a href="#privacy" className="text-muted-text hover:text-near-white transition-colors">
                Keys and privacy
              </a>
              <a href="#faq" className="text-muted-text hover:text-near-white transition-colors">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-border" aria-labelledby="schedule-heading">
        <div className="container-narrow max-w-4xl">
          <h2 id="schedule-heading" className="section-heading mb-4">
            January 14, 2027
          </h2>
          <p className="text-muted-text text-lg leading-relaxed mb-8 max-w-3xl">
            Four widely deployed text model IDs move to one replacement. Run the check while the old models still answer. After the shutdown, a diff against them cannot be measured.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            {[
              { id: "gpt-4o", snapshots: ["gpt-4o-2024-08-06", "gpt-4o-2024-11-20"] },
              { id: "gpt-4o-mini", snapshots: ["gpt-4o-mini-2024-07-18"] },
              { id: "gpt-4.1", snapshots: ["gpt-4.1-2025-04-14"] },
              { id: "gpt-4.1-mini", snapshots: ["gpt-4.1-mini-2025-04-14"] },
            ].map((model) => (
              <article key={model.id} className="bg-raised-dark border border-border rounded-card p-5">
                <h3 className="font-mono text-lg text-near-white">{model.id}</h3>
                <p className="text-sm text-muted-text mt-3">Snapshots retiring the same day</p>
                <ul className="mt-1 space-y-1">
                  {model.snapshots.map((snapshot) => (
                    <li key={snapshot} className="font-mono text-sm text-muted-text">
                      {snapshot}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="bg-raised-dark border border-primary-red/40 rounded-card p-5 mb-8">
            <p className="text-xs font-mono tracking-wide text-primary-red mb-2">REPLACEMENT</p>
            <p className="font-mono text-2xl text-near-white">gpt-6-luna</p>
            <p className="text-muted-text mt-3 leading-relaxed">
              OpenAI&apos;s migration note for GPT-4.x to GPT-6 Luna says to start at reasoning effort none and to check the output formats your application depends on. The receipt records the parameters you send, including reasoning effort, temperature, and max tokens.
            </p>
          </div>

          <p className="text-muted-text leading-relaxed">
            The same checker runs a text-prompt migration on OpenAI, xAI/Grok, Google Gemini, Groq, and open-weight hosts on a fixed allowlist. It compares text prompts. It does not cover speech, image, or realtime model retirements.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-raised-dark/50 border-b border-border scroll-mt-24" aria-labelledby="benchmark-heading" id="benchmark-csv">
        <div className="container-narrow max-w-4xl">
          <p className="text-sm font-mono tracking-wide text-primary-red mb-3">FREE DOWNLOAD · NO SIGNUP</p>
          <h2 id="benchmark-heading" className="section-heading mb-4">
            Free 25-prompt gpt-4o to gpt-6-luna migration benchmark CSV
          </h2>
          <p className="text-muted-text text-lg leading-relaxed mb-6 max-w-3xl">
            25 production-style text prompts for checking a move from <span className="font-mono text-near-white whitespace-nowrap">gpt-4o</span> or <span className="font-mono text-near-white whitespace-nowrap">gpt-4.1</span> to <span className="font-mono text-near-white whitespace-nowrap">gpt-6-luna</span> before the January 14, 2027 shutdown. They cover strict JSON without markdown fences, exact classification labels, date and entity extraction from messy text, hard character limits, benign requests that should not be refused, SQL, regex, and code returned without a wrapper, and fixed-format summaries.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8">
            <a href="/gpt4o-to-gpt6-luna-migration-benchmark-25.csv" download className={primaryLink}>
              Download the benchmark CSV
            </a>
            <Outbound href={TOOL_URL} className={secondaryLink}>
              Open Migration Check
            </Outbound>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <article className="bg-raised-dark border border-border rounded-card p-5">
              <h3 className="font-semibold text-near-white mb-2">Rows 1 to 10: Free Preview</h3>
              <p className="text-muted-text leading-relaxed text-sm md:text-base">
                Upload the file at <span className="font-mono text-near-white">migrate.anti-illogical.com</span> and run it with your own API key. Free Preview runs the first 10 rows and shows the side-by-side output comparison, refusal, length, latency, and cost. No signup.
              </p>
            </article>
            <article className="bg-raised-dark border border-border rounded-card p-5">
              <h3 className="font-semibold text-near-white mb-2">All 25 rows: Starter, Team, Audit</h3>
              <p className="text-muted-text leading-relaxed text-sm md:text-base">
                Starter runs all 25 rows with the same checks as Preview. Team also checks the <span className="font-mono text-near-white">expected</span>, <span className="font-mono text-near-white">format</span>, and <span className="font-mono text-near-white">required_keys</span> columns. Audit also checks the <span className="font-mono text-near-white">schema</span> column.
              </p>
            </article>
          </div>
          <p className="text-sm text-muted-text leading-relaxed">
            Columns: <span className="font-mono">id, prompt, system, expected, format, required_keys, schema</span>. The file is a set of test prompts with reference answers and rules. It is not a record of model results, and we have not published a run of it. Model tokens for any run are billed by the provider to the API key you supply.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-border scroll-mt-24" aria-labelledby="catches-heading" id="what-it-catches">
        <div className="container-narrow">
          <h2 id="catches-heading" className="section-heading mb-4">
            What the check catches
          </h2>
          <p className="section-subheading mb-10">
            One row, two calls, one receipt. Flags are measurements from this run. A missing measurement is recorded as not measured.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {checks.map((check) => (
              <article key={check.name} className="bg-raised-dark border border-border rounded-card p-6">
                <h3 className="text-lg font-semibold text-near-white mb-3">{check.name}</h3>
                <p className="text-muted-text leading-relaxed text-sm md:text-base">{check.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 max-w-3xl">
            <h3 className="text-xl font-semibold text-near-white mb-4">What you bring</h3>
            <ol className="space-y-4">
              {[
                "A CSV with one prompt per row. Optional columns: id, system, expected, format, required_keys, and schema. The expected, format, and required_keys columns are checked on Team and Audit; schema is checked on Audit.",
                "The provider and model that is retiring, and the provider and model that replaces it. Format rules accept json, regex, contains, and max_chars.",
                "Your own API key for each provider you call. Model tokens are billed by that provider to the key you supply.",
                "Optional shared parameters: temperature, max tokens, and reasoning effort on the replacement.",
              ].map((step, i) => (
                <li key={step} className="flex gap-4 p-4 bg-raised-dark border border-border rounded-lg">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-red/10 border border-primary-red/30 flex items-center justify-center font-mono font-bold text-primary-red text-sm">
                    {i + 1}
                  </span>
                  <p className="text-muted-text leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-raised-dark/50 border-b border-border scroll-mt-24" aria-labelledby="boundary-heading" id="boundary">
        <div className="container-narrow max-w-4xl">
          <h2 id="boundary-heading" className="section-heading mb-4 flex flex-wrap items-center gap-2">
            What this proves <Slash /> What this does not prove
          </h2>
          <p className="text-muted-text text-lg leading-relaxed mb-8">
            Every flag, and the summary, carries this boundary. The lines below are the rule printed on the receipt. They are not a result from a sample run.
          </p>

          <div className="space-y-4">
            {boundaries.map((row) => (
              <article key={row.flag} className="bg-background border border-border rounded-card p-5 md:p-6">
                <h3 className="font-mono text-sm text-near-white mb-4">{row.flag}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-mono tracking-wide text-evidence-green mb-2">WHAT THIS PROVES</p>
                    <p className="text-muted-text leading-relaxed">{row.proves}</p>
                  </div>
                  <div>
                    <p className="text-xs font-mono tracking-wide text-primary-red mb-2">WHAT THIS DOES NOT PROVE</p>
                    <p className="text-muted-text leading-relaxed">{row.doesNotProve}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <figure className="mt-6 bg-background border border-border rounded-card p-5 md:p-6">
            <figcaption className="text-xs font-mono tracking-wide text-muted-text mb-3">SUMMARY, ON EVERY RECEIPT</figcaption>
            <blockquote className="text-near-white leading-relaxed">{SUMMARY_BOUNDARY}</blockquote>
          </figure>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-border scroll-mt-24" aria-labelledby="pricing-heading" id="pricing">
        <div className="container-narrow">
          <h2 id="pricing-heading" className="section-heading mb-4">
            Pricing
          </h2>
          <p className="section-subheading mb-10">
            Free Preview is free and watermarked. A license key from Gumroad raises the row cap, unlocks export, and, on Team and Audit, turns on the expected, format, and rule checks for the tier you bought. Sold by BonAcqui LLC.
          </p>

          <div className="grid gap-4 md:hidden">
            {tiers.map((tier) => (
              <article key={tier.name} className="bg-raised-dark border border-border rounded-card p-5">
                <div className="flex items-baseline justify-between gap-4 mb-1">
                  <h3 className="text-lg font-semibold text-near-white">{tier.name}</h3>
                  <p className="text-near-white font-semibold">{tier.price}</p>
                </div>
                <p className="text-sm font-mono text-muted-text mb-3">{tier.rows} rows</p>
                <p className="text-muted-text leading-relaxed mb-4">{tier.includes}</p>
                <Outbound href={tier.href} className="text-primary-red hover:text-dark-red font-medium transition-colors">
                  {tier.cta}
                </Outbound>
              </article>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto border border-border rounded-card">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Model Retirement Migration Check license tiers, sold by BonAcqui LLC
              </caption>
              <thead className="bg-raised-dark text-muted-text">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Tier</th>
                  <th scope="col" className="px-4 py-3 font-medium">Price</th>
                  <th scope="col" className="px-4 py-3 font-medium">Rows</th>
                  <th scope="col" className="px-4 py-3 font-medium">Included</th>
                  <th scope="col" className="px-4 py-3 font-medium">License</th>
                </tr>
              </thead>
              <tbody>
                {tiers.map((tier) => (
                  <tr key={tier.name} className="border-t border-border">
                    <th scope="row" className="px-4 py-4 font-semibold text-near-white align-top">
                      {tier.name}
                    </th>
                    <td className="px-4 py-4 text-near-white align-top whitespace-nowrap">{tier.price}</td>
                    <td className="px-4 py-4 text-near-white align-top whitespace-nowrap">{tier.rows}</td>
                    <td className="px-4 py-4 text-muted-text align-top leading-relaxed">{tier.includes}</td>
                    <td className="px-4 py-4 align-top whitespace-nowrap">
                      <Outbound href={tier.href} className="text-primary-red hover:text-dark-red font-medium transition-colors">
                        {tier.cta}
                      </Outbound>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-muted-text text-sm leading-relaxed mt-6 max-w-3xl">
            Model calls are billed by the provider to the key you supply. The license fee is for the checker. Free Preview and Starter run the side-by-side comparison, refusal, length, latency, and cost checks and ignore the expected, format, required_keys, and schema columns. Free Preview watermarks the report at 10 rows. Team adds expected outputs, format rules, and required keys. Audit adds JSON Schema checks, custom length thresholds, pricing overrides, and a project name.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-raised-dark/50 border-b border-border scroll-mt-24" aria-labelledby="privacy-heading" id="privacy">
        <div className="container-narrow max-w-3xl">
          <h2 id="privacy-heading" className="section-heading mb-6">
            Bring your own key
          </h2>
          <blockquote className="border-l-2 border-primary-red pl-5 text-near-white text-lg leading-relaxed">
            {PRIVACY_STATEMENT}
          </blockquote>
          <div className="mt-8 space-y-4 text-muted-text leading-relaxed">
            <p>
              Keys are entered in password fields and held in memory for the run. Prompts go out with each call. The CSV is not uploaded as a stored file, and the report is built in your browser.
            </p>
            <p>
              The Worker forwards a call only to the provider you chose from a fixed allowlist: OpenAI, xAI/Grok, Google Gemini, Groq, and named open-weight hosts. It does not take an arbitrary base URL.
            </p>
            <p>
              Anti-Illogical is a BonAcqui LLC company. License keys for this check are sold by BonAcqui LLC.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 border-b border-border scroll-mt-24" aria-labelledby="faq-heading" id="faq">
        <div className="container-narrow max-w-3xl">
          <h2 id="faq-heading" className="section-heading mb-10">
            FAQ
          </h2>
          <div className="space-y-8">
            {faqs.map((faq) => (
              <article key={faq.question} className="border-b border-border pb-8">
                <h3 className="text-xl font-semibold text-near-white mb-3">{faq.question}</h3>
                <p className="text-muted-text leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="close-heading">
        <div className="container-narrow text-center max-w-3xl mx-auto">
          <h2 id="close-heading" className="section-heading mb-4">
            Run it before the models stop answering.
          </h2>
          <p className="text-muted-text text-lg leading-relaxed mb-8">
            January 14, 2027. <span className="font-mono text-near-white whitespace-nowrap">gpt-4o</span>, <span className="font-mono text-near-white whitespace-nowrap">gpt-4o-mini</span>, <span className="font-mono text-near-white whitespace-nowrap">gpt-4.1</span>, and <span className="font-mono text-near-white whitespace-nowrap">gpt-4.1-mini</span> to <span className="font-mono text-near-white whitespace-nowrap">gpt-6-luna</span>, or a migration across OpenAI, xAI/Grok, Google Gemini, Groq, and open-weight hosts.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Outbound href={TOOL_URL} className={primaryLink}>
              Run the check
            </Outbound>
            <Outbound href={LICENSE_URL} className={secondaryLink}>
              Buy a license key
            </Outbound>
          </div>
          <p className="text-sm text-muted-text mt-8">
            Sold by BonAcqui LLC.{" "}
            <Link href="/projects" className="text-primary-red hover:text-dark-red transition-colors">
              Back to projects
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
