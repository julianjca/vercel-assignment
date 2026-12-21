import { getArticle, getTrending } from "../lib/api";
import ArticleCard from "./article-card";

const grid = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4";

export default async function Trending({ slug }: { slug: Promise<string> }) {
  const current = await getArticle(await slug);
  const articles = await getTrending(current?.id ?? "");
  if (articles.length === 0) return null;

  return (
    <div className={grid}>
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}

export function TrendingSkeleton() {
  return (
    <div className={grid}>
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="h-64 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-900" />
      ))}
    </div>
  );
}
