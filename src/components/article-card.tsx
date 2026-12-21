import Image from "next/image";
import Link from "next/link";
import { formatDate, type Article } from "../lib/api";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600"
    >
      <div className="relative aspect-[16/10] bg-zinc-100 dark:bg-zinc-900">
        <Image
          src={article.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="uppercase tracking-wide">{article.category.replace("-", " ")}</span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </div>
        <h3 className="text-lg font-semibold leading-snug group-hover:underline">{article.title}</h3>
      </div>
    </Link>
  );
}
