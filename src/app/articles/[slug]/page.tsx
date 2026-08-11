import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticle, articles } from "@/data/articles";
import { readArticleContent } from "@/lib/articles";
import { ArticleDetail } from "@/components/articles/ArticleDetail";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const article = getArticle(resolvedParams.slug);

  if (!article) {
    return { title: "Article Not Found | Anti-Illogical" };
  }

  return {
    title: `${article.title} | Anti-Illogical`,
    description: article.summary,
    openGraph: {
      title: `${article.title} | Anti-Illogical`,
      description: article.summary,
      type: "article",
    },
  };
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({ params }: Props) {
  const resolvedParams = await params;
  const article = getArticle(resolvedParams.slug);

  if (!article) {
    notFound();
  }

  const content = readArticleContent(article.slug);

  if (!content) {
    notFound();
  }

  return <ArticleDetail article={article} content={content} />;
}
