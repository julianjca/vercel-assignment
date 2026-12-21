import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Trending, { TrendingSkeleton } from "../../../components/trending";
import { formatDate, getArticle, getArticles } from "../../../lib/api";

export async function generateStaticParams() {
  const articles = await getArticles({ limit: "100" });
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: LayoutProps<"/articles/[slug]">): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author.name }],
    openGraph: {
      type: "article",
      siteName: "Vercel Daily",
      title: article.title,
      description: article.excerpt,
      url: `/articles/${article.slug}`,
      images: [article.image],
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      section: article.category,
    },
  };
}

async function ArticleHeader({ params }: Pick<LayoutProps<"/articles/[slug]">, "params">) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="uppercase tracking-wide">{article.category.replace("-", " ")}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{article.title}</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">{article.excerpt}</p>
      <p className="text-sm font-medium">By {article.author.name}</p>
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900">
        <Image
          src={article.image}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-cover"
        />
      </div>
    </>
  );
}

function ArticleHeaderSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-6">
      <div className="h-4 w-40 rounded bg-zinc-200 dark:bg-zinc-900" />
      <div className="h-10 w-3/4 rounded bg-zinc-200 dark:bg-zinc-900" />
      <div className="h-16 rounded bg-zinc-200 dark:bg-zinc-900" />
      <div className="aspect-[16/10] rounded-lg bg-zinc-200 dark:bg-zinc-900" />
    </div>
  );
}

export default function ArticleLayout({ children, params }: LayoutProps<"/articles/[slug]">) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 py-10">
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <Suspense fallback={<ArticleHeaderSkeleton />}>
          <ArticleHeader params={params} />
        </Suspense>
        {children}
      </article>
      <section>
        <h2 className="mb-6 text-2xl font-semibold">Trending</h2>
        <Suspense fallback={<TrendingSkeleton />}>
          <Trending slug={params.then((p) => p.slug)} />
        </Suspense>
      </section>
    </div>
  );
}
