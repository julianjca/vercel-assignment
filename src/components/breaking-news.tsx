import Link from "next/link";
import { getArticle, getBreakingNews } from "../lib/api";

export default async function BreakingNews() {
  const news = await getBreakingNews();
  if (!news) return null;
  const article = await getArticle(news.articleId);

  return (
    <Link
      href={`/articles/${article?.slug ?? news.articleId}`}
      className="flex w-full items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm hover:border-red-300 dark:border-red-900 dark:bg-red-950/40 dark:hover:border-red-800"
    >
      <span className="shrink-0 rounded bg-red-600 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">
        Breaking
      </span>
      <span className="truncate font-medium">{news.headline}</span>
    </Link>
  );
}

export function BreakingNewsSkeleton() {
  return <div className="h-[46px] w-full animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-900" />;
}
