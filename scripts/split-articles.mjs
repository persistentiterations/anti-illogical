import fs from "node:fs";
import path from "node:path";

const source = "C:/Users/moop/Downloads/Articles on X.com/ARTICLES IN TXT FOR TTS/All_Articles_Combined_39_May_2026.txt";
const outDir = path.resolve("content/articles");

const slugMap = {
  "Great_Work_Transitional_Context_2026-05-13.md": "great-work-transitional-context",
  "algorithmic-dysgenics.txt": "algorithmic-dysgenics",
  "automated-out.txt": "automated-out",
  "corporate-singularity.txt": "corporate-singularity",
  "direct-democracy-2.txt": "direct-democracy-2",
  "mine-mine-mine.txt": "mine-mine-mine",
  "processing-power-and-other-green-flags.txt": "processing-power-and-other-green-flags",
  "rice-paper-bodies.txt": "rice-paper-bodies",
  "sacred-cows.txt": "sacred-cows",
  "The Convergence - Synaptient.txt": "the-convergence",
  "The Primitive Is Not Addition - Synaptient.txt": "the-primitive",
  "The Resonance Score - Synaptient.txt": "the-resonance-score",
  "the-activation-doctrine.txt": "the-activation-doctrine",
  "the-age-of-radical-optionality.txt": "the-age-of-radical-optionality",
  "the-canon.txt": "the-canon",
  "the-card-table.txt": "the-card-table",
  "the-certificate.txt": "the-certificate",
  "the-disassembly-line.txt": "the-disassembly-line",
  "the-governmental-singularity.txt": "the-governmental-singularity",
  "the-great-work.txt": "the-great-work",
  "the-inversion.txt": "the-inversion",
  "the-invitation.txt": "the-invitation",
  "the-load-bearing-wall.txt": "the-load-bearing-wall",
  "the-logientia.txt": "the-logientia",
  "the-loop-is-live.txt": "the-loop-is-live",
  "the-measure.txt": "the-measure",
  "the-meek-shall-inherit-the-earth.txt": "the-meek-shall-inherit-the-earth",
  "the-obligation.txt": "the-obligation",
  "the-olive-branch.txt": "the-olive-branch",
  "the-reasoning-layer.txt": "the-reasoning-layer",
  "the-second-job.txt": "the-second-job",
  "the-sticker.txt": "the-sticker",
  "the-swarm.txt": "the-swarm",
  "the-synaptient.txt": "the-synaptient",
  "the-wrong-layer.txt": "the-wrong-layer",
  "they-made-it-this-way.txt": "they-made-it-this-way",
  "Unstacked - Synaptient.txt": "unstacked",
  "water-seeks-level.txt": "water-seeks-level",
  "you-already-said-yes.txt": "you-already-said-yes",
};

const scrapeSlugs = new Set(["the-convergence", "the-primitive", "the-resonance-score", "unstacked"]);
const excludeSlugs = new Set(["great-work-transitional-context"]);
const articleTitles = {
  "the-convergence": "The Convergence",
  "the-primitive": "The Primitive Is Not Addition",
  "the-resonance-score": "The Resonance Score",
  unstacked: "Unstacked",
};

const text = fs.readFileSync(source, "utf8");
const lines = text.split(/\r?\n/);

const articles = [];
let current = null;

for (const raw of lines) {
  const line = raw.replace(/\uFEFF/g, "");
  const m = line.match(/^\*\*\*\s*(.+?)\s*\*\*\*$/);
  if (m) {
    if (current) articles.push(current);
    current = { key: m[1].trim().replace(/[\u2014\u2013]/g, "-"), body: [] };
  } else if (current) {
    current.body.push(line);
  }
}
if (current) articles.push(current);

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

let written = 0;
const results = [];

for (const art of articles) {
  const slug = slugMap[art.key];
  if (!slug) {
    results.push({ slug: null, key: art.key, status: "SKIPPED - no slug mapping" });
    continue;
  }

  if (excludeSlugs.has(slug)) {
    results.push({ slug, status: "SKIPPED - excluded (working doc)" });
    continue;
  }

  let content = art.body;

  if (scrapeSlugs.has(slug)) {
    content = content
      .map((l) => l.trim())
      .filter((l) => {
        const t = l.trim();
        if (!t) return true;
        if (t.includes("\uFFFD")) return false;
        if (t === "SYNAPTIENT") return false;
        if (/^SYNAPTIENT\s+(ARTICLES|LEGISLATION|THINKERS|ABOUT)/.test(t)) return false;
        if (t === "ARTICLES" || t === "LEGISLATION" || t === "THINKERS" || t === "ABOUT") return false;
        if (t.includes("synaptient.com")) return false;
        if (t.includes("https://synaptient.com/")) return false;
        if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(t)) return false;
        if (/^\d{1,2}\/\d{1,2}\/\d{2,4},\s+\d{1,2}:\d{2}/.test(t)) return false;
        if (/^\d+\/\d+$/.test(t)) return false;
        if (t.includes("All Articles")) return false;
        return true;
      });
  } else {
    content = content
      .map((l) => l.replace(/\s+$/g, ""))
      .filter((l) => {
        const t = l.trim();
        if (t.includes("\uFFFD")) return false;
        if (t.includes("synaptient.com")) return false;
        if (t.includes("All Articles")) return false;
        return true;
      });
  }

  const cleaned = [];
  let firstNonBlank = true;
  for (const l of content) {
    if (firstNonBlank) {
      if (l.trim() === "") continue;
      if (/^\d+$/.test(l.trim())) continue;
      firstNonBlank = false;
    }
    if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(l.trim())) continue;
    cleaned.push(l);
  }

  while (cleaned.length && cleaned[cleaned.length - 1].trim() === "") cleaned.pop();

  if (scrapeSlugs.has(slug)) {
    const isSectionHeader = (l) => {
      const t = l.trim();
      return (
        t.length > 2 &&
        t.length <= 60 &&
        /^([IVX]+\.\s+)?[A-Z][A-Z0-9 ,'.\/—\u2013\u2014-]+$/.test(t) &&
        !/\d{1,2}\/\d{1,2}/.test(t)
      );
    };
    const withBreaks = [];
    for (const l of cleaned) {
      if (isSectionHeader(l) && withBreaks.length && withBreaks[withBreaks.length - 1].trim() !== "") {
        withBreaks.push("");
      }
      withBreaks.push(l);
    }
    cleaned.length = 0;
    cleaned.push(...withBreaks);
  }

  if (scrapeSlugs.has(slug)) {
    const title = articleTitles[slug];
    const idx = cleaned.findIndex((l) => l.trim() === title);
    if (idx !== -1) cleaned.splice(idx, 1);
  }

  const collapsed = [];
  let blankRun = 0;
  for (const l of cleaned) {
    if (l.trim() === "") {
      blankRun++;
      if (blankRun === 1) collapsed.push("");
    } else {
      blankRun = 0;
      collapsed.push(l);
    }
  }

  const out = collapsed.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  fs.writeFileSync(path.join(outDir, `${slug}.md`), out, "utf8");
  written++;
  results.push({ slug, status: "OK", lines: collapsed.length });
}

console.log("Wrote", written, "files");
console.table(results);
