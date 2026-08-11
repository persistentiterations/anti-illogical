import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Slash } from "@/components/ui/Slash";
import { articles, articleSeries, getArticlesBySeries, seriesOrder } from "@/data/articles";
import { estimateReadTime } from "@/lib/articles";

export default function ArticlesPage() {
  return (
    <div className="min-h-screen">
      <section className="py-16 md:py-24 border-b border-border" aria-labelledby="articles-hero-heading">
        <div className="container-narrow text-center max-w-4xl mx-auto">
          <h1 id="articles-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6">
            Articles
          </h1>
          <p className="text-lg md:text-xl text-muted-text leading-relaxed">
            The full library. Long-form work on dissolution, singularities, and what the transition means for the people living through it.
          </p>
          <p className="text-sm text-primary-red/80 mt-6 font-mono">
            {articles.length} essays · {articles.reduce((sum, a) => sum + a.wordCount, 0).toLocaleString()} words
          </p>
        </div>
      </section>

      {seriesOrder.map((seriesName) => {
        const seriesArticles = getArticlesBySeries(seriesName);
        if (seriesArticles.length === 0) return null;
        const series = articleSeries.find((s) => s.name === seriesName);

        return (
          <section key={seriesName} className="py-12 md:py-16 border-b border-border last:border-b-0" aria-labelledby={`series-${seriesName}-heading`}>
            <div className="container-narrow">
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-primary-red font-mono text-sm">{String(seriesOrder.indexOf(seriesName) + 1).padStart(2, "0")}</span>
                  <Slash size="sm" />
                  <h2 id={`series-${seriesName}-heading`} className="section-heading">{seriesName}</h2>
                </div>
                {series?.description && (
                  <p className="text-muted-text max-w-3xl leading-relaxed">{series.description}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list" aria-label={seriesName}>
                {seriesArticles.map((article) => (
                  <article key={article.slug} className="group" role="listitem">
                    <Link href={`/articles/${article.slug}`} className="block h-full">
                      <Card className="h-full flex flex-col">
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <h3 className="text-lg font-semibold text-near-white group-hover:text-primary-red transition-colors">
                            {article.title}
                          </h3>
                          {article.externalUrl && (
                            <span className="badge bg-neutral-blue/20 text-neutral-blue border border-neutral-blue/30 shrink-0">
                              Synaptient
                            </span>
                          )}
                        </div>
                        <p className="text-muted-text text-sm mb-4 flex-1">{article.summary}</p>
                        <div className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-red hover:text-dark-red transition-colors group-hover:gap-2">
                          Read article <Slash size="sm" />
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-text/70 font-mono mt-3 pt-3 border-t border-border/60">
                          <span>{estimateReadTime(article.wordCount)} min</span>
                          <span>·</span>
                          <span>{article.wordCount.toLocaleString()} words</span>
                        </div>
                      </Card>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="py-16 md:py-20 bg-raised-dark/50 border-t border-border" aria-labelledby="articles-related-heading">
        <div className="container-narrow text-center max-w-3xl mx-auto">
          <h2 id="articles-related-heading" className="section-heading mb-4">From Essays to Boundaries</h2>
          <p className="text-muted-text mb-8 max-w-2xl mx-auto">
            The analysis in these essays feeds the protection stack: external monitoring (ExoMCP), activation-level detection (Viral Sentinel), and the distributed-intent research program.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/insights" className="inline-flex items-center justify-center px-4 py-2 text-base gap-2 font-medium rounded-lg bg-raised-dark text-near-white border border-border hover:border-primary-red/50 hover:bg-raised-dark/80 transition-all duration-200 focus-visible-ring">
              Security Insights
            </Link>
            <Link href="/projects/swarm-security" className="inline-flex items-center justify-center px-4 py-2 text-base gap-2 font-medium rounded-lg bg-raised-dark text-near-white border border-border hover:border-primary-red/50 hover:bg-raised-dark/80 transition-all duration-200 focus-visible-ring">
              Distributed Intent Research
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
