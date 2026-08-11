import fs from "node:fs";
import path from "node:path";

const contentDir = path.join(process.cwd(), "content", "articles");

export function readArticleContent(slug: string): string | null {
  try {
    return fs.readFileSync(path.join(contentDir, `${slug}.md`), "utf8");
  } catch {
    return null;
  }
}

export function estimateReadTime(wordCount: number): number {
  return Math.max(1, Math.round(wordCount / 200));
}
