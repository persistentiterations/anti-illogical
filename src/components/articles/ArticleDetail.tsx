import Link from "next/link";
import { Article } from "@/data/articles";
import { estimateReadTime } from "@/lib/articles";
import { Slash } from "@/components/ui/Slash";

function normalizeLine(line: string): string {
  return line.trim().replace(/[ \t]+/g, " ");
}

function looksLikeHeading(line: string): boolean {
  const t = normalizeLine(line);
  if (!t || t.length > 70) return false;
  if (/^[IVX\d]+[\.\)]\s/.test(t)) return true;
  if (/^[A-Z][A-Z0-9 \'.,/—–-]{4,}$/.test(t)) return true;
  const compact = t.replace(/[\u2014\u2013–—-]/g, " ");
  if (/^[A-Z][a-z]+(?:\s+[A-Z][a-z']+)+$/.test(compact)) {
    return !/[.,;:?!]$/.test(t);
  }
  return false;
}

function skipFrontmatterBlock(block: string, article: Article): boolean {
  const first = normalizeLine(block.split("\n")[0] || "");
  const t = first;
  if (!t) return true;
  if (t.toLowerCase() === article.title.toLowerCase()) return true;
  if (article.series && t.startsWith(article.series)) return true;
  if (/^(The Naming|The Race|Philosophy & Origins|Economics & What Comes Next|Culture & Futures|Consciousness & Consequence|THE PATTERN|ARCHITECTURE|THE DISCIPLINE)$/.test(t)) return true;
  if (/^(White Paper|Governance Doctrine)/i.test(t)) return true;
  if (/^James (Allen )?Clow/i.test(t)) return true;
  if (/^view the thinkers catalogue/i.test(t)) return true;
  if (/^[A-Z][a-z]+ \d{4}$/.test(t)) return true;
  if (/^Established \d{4}/.test(t)) return true;
  return false;
}

function dropBlock(block: string): boolean {
  const t = normalizeLine(block);
  if (!t) return true;
  if (/^James (Allen )?Clow/i.test(t)) return true;
  if (/^view the thinkers catalogue/i.test(t)) return true;
  return false;
}

function renderBlock(block: string, key: number) {
  const rawLines = block.split("\n").map(normalizeLine);
  const first = rawLines[0] || "";
  const isQuote = first.startsWith(">");

  if (isQuote) {
    return (
      <blockquote key={key} className="border-l-2 border-primary-red/40 pl-4 my-6 text-muted-text font-mono text-sm leading-relaxed">
        {rawLines.map((l, i) => {
          const stripped = l.replace(/^\>\s?/, "");
          return stripped ? <div key={i}>{stripped}</div> : <div key={i}>&nbsp;</div>;
        })}
      </blockquote>
    );
  }

  if (rawLines.length === 1) {
    if (looksLikeHeading(first)) {
      return (
        <h2 key={key} className="text-xl md:text-2xl font-semibold text-near-white mt-10 mb-4 tracking-tight">
          {first}
        </h2>
      );
    }
    return (
      <p key={key} className="my-5 text-muted-text leading-relaxed">
        {first}
      </p>
    );
  }

  const head = looksLikeHeading(first);
  const body = rawLines.join(" ");
  return (
    <div key={key}>
      {head ? (
        <h2 className="text-xl md:text-2xl font-semibold text-near-white mt-10 mb-4 tracking-tight">{first}</h2>
      ) : null}
      <p className="my-5 text-muted-text leading-relaxed">{head ? body.replace(first, "").trim() : body}</p>
    </div>
  );
}

export function ArticleDetail({ article, content }: { article: Article; content: string }) {
  const blocks = content
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  let start = 0;
  while (start < blocks.length && skipFrontmatterBlock(blocks[start], article)) {
    start++;
  }

  const body = blocks.slice(start).filter((b) => !dropBlock(b));

  const readTime = estimateReadTime(article.wordCount);

  return (
    <article className="min-h-screen">
      <header className="py-16 md:py-24 border-b border-border" aria-labelledby="article-title">
        <div className="container-narrow max-w-4xl">
          <p className="text-sm font-mono text-primary-red/80 mb-4 uppercase tracking-widest">{article.series}</p>
          <h1 id="article-title" className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight text-near-white mb-6">
            {article.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-text leading-relaxed mb-8">{article.summary}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-text font-mono">
            {(article.author || article.date) && (
              <span>
                {[article.author, article.date].filter(Boolean).join(" · ")}
              </span>
            )}
            {article.author || article.date ? <Slash size="sm" /> : null}
            <span>{article.wordCount.toLocaleString()} words</span>
            <Slash size="sm" />
            <span>{readTime} min read</span>
            <Slash size="sm" />
            {article.externalUrl ? (
              <a href={article.externalUrl} target="_blank" rel="noopener noreferrer" className="text-primary-red hover:text-dark-red transition-colors">
                {article.source}
              </a>
            ) : (
              <span>{article.source}</span>
            )}
          </div>
        </div>
      </header>

      <div className="container-narrow max-w-4xl py-14 md:py-16">
        {body.map((block, i) => renderBlock(block, i))}
      </div>

      <footer className="border-t border-border py-10">
        <div className="container-narrow max-w-4xl flex justify-between items-center">
          <Link href="/articles" className="text-sm font-medium text-primary-red hover:text-dark-red transition-colors">
            ← All Articles
          </Link>
          <Link href="/projects" className="text-sm font-medium text-muted-text hover:text-near-white transition-colors">
            Research to Projects →
          </Link>
        </div>
      </footer>
    </article>
  );
}
