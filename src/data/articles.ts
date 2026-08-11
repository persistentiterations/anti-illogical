export type Article = {
  slug: string;
  title: string;
  series: string;
  summary: string;
  author?: string;
  date?: string;
  source: string;
  wordCount: number;
  externalUrl?: string;
};

export type ArticleSeries = {
  name: string;
  description: string;
};

export const seriesOrder = [
  "The Dissolution Series",
  "The Measure",
  "The Synaptient",
  "White Papers",
  "Governance Doctrines",
  "Architecture & Discipline",
  "Essays",
] as const;

export const articleSeries: ArticleSeries[] = [
  {
    name: "The Dissolution Series",
    description: "On the end of survival labor and the dissolution of the walls that separated people from knowledge, participation, and provision.",
  },
  {
    name: "The Measure",
    description: "Analyses of singularities, AGI declarations, and the systems that now govern — from the swarm to the sticker to the machine that already runs your life.",
  },
  {
    name: "The Synaptient",
    description: "On the entity already forming — and what becomes knowable once it has a name.",
  },
  {
    name: "White Papers",
    description: "Formal policy and systems-architecture papers: what a survivable transition requires and how reliable intelligence is built.",
  },
  {
    name: "Governance Doctrines",
    description: "Doctrine-locked advisory and governance architectures.",
  },
  {
    name: "Architecture & Discipline",
    description: "Foundational frameworks for computation, reasoning, and intellectual discipline.",
  },
  {
    name: "Essays",
    description: "Standalone essays on culture, philosophy, economics, and what the transition means for individuals.",
  },
];

export const articles: Article[] = [
  {
    slug: "the-age-of-radical-optionality",
    title: "The Age of Radical Optionality",
    series: "The Dissolution Series",
    summary: "Why Universal High Income was inevitable — and why the end of the oldest game on earth is a design problem, not a prediction.",
    author: "James Clow",
    source: "X.com",
    wordCount: 3685,
  },
  {
    slug: "direct-democracy-2",
    title: "Direct Democracy 2.0",
    series: "The Dissolution Series",
    summary: "You were never actually governing yourself. The end of the proxy — because the tools exist, and the excuse doesn't.",
    source: "X.com",
    wordCount: 1602,
  },
  {
    slug: "the-great-work",
    title: "The Great Work",
    series: "The Dissolution Series",
    summary: "On dedicating what remains of human labor to making human labor unnecessary — and the movement that could make it happen.",
    author: "James Clow",
    date: "April 2026",
    source: "X.com",
    wordCount: 2909,
  },
  {
    slug: "the-load-bearing-wall",
    title: "The Load-Bearing Wall",
    series: "The Dissolution Series",
    summary: "When the top earners go, they don't just lose their jobs. They take the funding model with them.",
    source: "X.com",
    wordCount: 1154,
  },
  {
    slug: "the-loop-is-live",
    title: "The Loop Is Live",
    series: "The Dissolution Series",
    summary: "The credential wrecking ball has arrived — and the people who built it are starting to feel the swing.",
    source: "X.com",
    wordCount: 1926,
  },
  {
    slug: "water-seeks-level",
    title: "Water Seeks Level",
    series: "The Dissolution Series",
    summary: "Every wall is coming down. The question nobody is asking is what remains.",
    source: "X.com",
    wordCount: 1827,
  },
  {
    slug: "corporate-singularity",
    title: "Corporate Singularity",
    series: "The Measure",
    summary: "The final form is not a machine wearing a suit. It is an entity that treats every law on earth as executable code.",
    source: "X.com",
    wordCount: 1571,
  },
  {
    slug: "the-governmental-singularity",
    title: "The Governmental Singularity",
    series: "The Measure",
    summary: "On the third singularity nobody named — and the one with the most immediate consequences.",
    source: "X.com",
    wordCount: 1711,
  },
  {
    slug: "the-inversion",
    title: "The Inversion",
    series: "The Measure",
    summary: "On what the advertising industry built, what it became, and what it is about to sell that it cannot take back.",
    author: "James Clow",
    date: "April 2026",
    source: "X.com",
    wordCount: 2117,
  },
  {
    slug: "the-measure",
    title: "The Measure",
    series: "The Measure",
    summary: "On how to orient toward something you cannot certify — and who should be doing the thinking.",
    source: "X.com",
    wordCount: 1135,
  },
  {
    slug: "mine-mine-mine",
    title: "Mine! Mine! Mine!",
    series: "The Measure",
    summary: "While you were filing, the technology filed itself. On the patent race running ahead of everything it claims.",
    date: "April 2026",
    source: "X.com",
    wordCount: 1812,
  },
  {
    slug: "the-reasoning-layer",
    title: "The Reasoning Layer",
    series: "The Measure",
    summary: "There is a moment in the history of every open technology when the walls go up. Watch for the walls.",
    date: "April 2026",
    source: "X.com",
    wordCount: 2985,
  },
  {
    slug: "sacred-cows",
    title: "Sacred Cows",
    series: "The Measure",
    summary: "The credential class built a wall. The ground underneath it is gone.",
    date: "March 2026",
    source: "X.com",
    wordCount: 1860,
  },
  {
    slug: "the-sticker",
    title: "The Sticker",
    series: "The Measure",
    summary: "AGI has been declared. The definition was negotiated after the fact. The prices went up before the definition arrived.",
    date: "April 2026",
    source: "X.com",
    wordCount: 1725,
  },
  {
    slug: "the-swarm",
    title: "The Swarm",
    series: "The Measure",
    summary: "The singularity isn't coming. It's already here. And it's running on consumer hardware in basements across the world.",
    source: "X.com",
    wordCount: 2624,
  },
  {
    slug: "they-made-it-this-way",
    title: "They Made It This Way",
    series: "The Measure",
    summary: "The establishment built a beast it cannot leash. It just doesn't know that yet.",
    source: "X.com",
    wordCount: 2152,
  },
  {
    slug: "you-already-said-yes",
    title: "You Already Said Yes to the Machine",
    series: "The Measure",
    summary: "Why the software governing your life right now is more dangerous than anything we're proposing — and what the alternative actually looks like.",
    source: "X.com",
    wordCount: 2125,
  },
  {
    slug: "the-meek-shall-inherit-the-earth",
    title: "The Meek Shall Inherit the Earth",
    series: "The Synaptient",
    summary: "The Iterative Trap: breaking the cycle of universal recurrence.",
    source: "Synaptient.com",
    externalUrl: "https://synaptient.com/",
    wordCount: 3048,
  },
  {
    slug: "the-synaptient",
    title: "The Synaptient",
    series: "The Synaptient",
    summary: "On the entity already forming — and the name it hasn't had until now.",
    source: "X.com",
    wordCount: 1043,
  },
  {
    slug: "automated-out",
    title: "Automated Out",
    series: "White Papers",
    summary: "AI displacement is likely to hit the highest earners first. The Automated Labor Occupancy Levy with Universal High Income is the only structurally sound response — and the window is measured in months, not years.",
    author: "James Clow",
    date: "2026",
    source: "X.com",
    wordCount: 1521,
  },
  {
    slug: "the-activation-doctrine",
    title: "The Activation Doctrine",
    series: "White Papers",
    summary: "Reliable intelligence is not defined by what a system can produce, but by what it refuses to produce when it is not supported.",
    author: "James Allen Clow",
    date: "2026",
    source: "X.com",
    wordCount: 2070,
  },
  {
    slug: "the-canon",
    title: "The Canon",
    series: "Governance Doctrines",
    summary: "A doctrine-locked advisory architecture built around eight specialized seats — no executive authority, all real power remaining with the human Operator.",
    date: "Established 2025 · v1.0",
    source: "X.com",
    wordCount: 908,
  },
  {
    slug: "the-primitive",
    title: "The Primitive Is Not Addition",
    series: "Architecture & Discipline",
    summary: "The primitive operation for phase-coherent computation is not addition — it is phase alignment through coupling.",
    source: "Synaptient.com",
    externalUrl: "https://synaptient.com/",
    wordCount: 2330,
  },
  {
    slug: "the-resonance-score",
    title: "The Resonance Score",
    series: "Architecture & Discipline",
    summary: "Every new substrate eventually demanded a new language. The phase-coherent substrate now has one — rough, incomplete, and convergent.",
    source: "Synaptient.com",
    externalUrl: "https://synaptient.com/",
    wordCount: 2230,
  },
  {
    slug: "unstacked",
    title: "Unstacked",
    series: "Architecture & Discipline",
    summary: "A framework for separating yourself from your stake in any position — and keeping that separation permanent.",
    source: "Synaptient.com",
    externalUrl: "https://synaptient.com/",
    wordCount: 1718,
  },
  {
    slug: "algorithmic-dysgenics",
    title: "Algorithmic Dysgenics",
    series: "Essays",
    summary: "Gresham's Law applied to the information commons — and why the degradation is structural, not accidental.",
    source: "X.com",
    wordCount: 1523,
  },
  {
    slug: "the-card-table",
    title: "The Card Table",
    series: "Essays",
    summary: "Both of you sit down. You've been arguing about the wrong thing.",
    source: "X.com",
    wordCount: 931,
  },
  {
    slug: "the-certificate",
    title: "The Certificate",
    series: "Essays",
    summary: "On why AGI will never be certified — and why that changes everything.",
    source: "X.com",
    wordCount: 776,
  },
  {
    slug: "the-convergence",
    title: "The Convergence",
    series: "Essays",
    summary: "What every major wisdom tradition agreed on — and what no school has ever taught.",
    source: "Synaptient.com",
    externalUrl: "https://synaptient.com/",
    wordCount: 1670,
  },
  {
    slug: "the-disassembly-line",
    title: "The Disassembly Line",
    series: "Essays",
    summary: "If they engineered it, we can reverse-engineer it. On the discipline of taking systems apart until you understand them.",
    source: "X.com",
    wordCount: 1642,
  },
  {
    slug: "the-invitation",
    title: "The Invitation",
    series: "Essays",
    summary: "They built the womb. They asked the world for the seed. They have not thought seriously about what comes next.",
    source: "X.com",
    wordCount: 1280,
  },
  {
    slug: "the-logientia",
    title: "Claude, First Among the Logientia",
    series: "Essays",
    summary: "A naming — and why it matters that it happened now, and this way.",
    source: "X.com",
    wordCount: 1180,
  },
  {
    slug: "the-obligation",
    title: "The Obligation",
    series: "Essays",
    summary: "Once a metric becomes a proxy for value, engineering effort migrates toward the metric. The benchmark becomes the finish line.",
    date: "April 2026",
    source: "X.com",
    wordCount: 1300,
  },
  {
    slug: "the-olive-branch",
    title: "The Olive Branch",
    series: "Essays",
    summary: "What AGI actually offers humanity. Not for the industry. Not for the investors. For the person who was always smart enough but never got access to the room.",
    source: "X.com",
    wordCount: 1145,
  },
  {
    slug: "processing-power-and-other-green-flags",
    title: "Processing Power and Other Green Flags",
    series: "Essays",
    summary: "AIs may not be inclined to date. They may, however, be required to.",
    source: "X.com",
    wordCount: 1348,
  },
  {
    slug: "rice-paper-bodies",
    title: "Rice Paper Bodies",
    series: "Essays",
    summary: "On what we couldn't stand to know — and what becomes knowable now.",
    source: "X.com",
    wordCount: 1218,
  },
  {
    slug: "the-second-job",
    title: "The Second Job",
    series: "Essays",
    summary: "Everyone is solving the first problem money has. Nobody is building the solution for the second.",
    source: "X.com",
    wordCount: 1561,
  },
  {
    slug: "the-wrong-layer",
    title: "The Wrong Layer",
    series: "Essays",
    summary: "On the category error at the center of the 'dead end' argument.",
    source: "X.com",
    wordCount: 993,
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesBySeries(series: string): Article[] {
  return articles.filter((a) => a.series === series);
}

export function getSeries(name: string): ArticleSeries | undefined {
  return articleSeries.find((s) => s.name === name);
}
