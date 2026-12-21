import type { Metadata } from "next";
import { Suspense } from "react";
import ArticleCard from "../../components/article-card";
import SearchForm from "../../components/search-form";
import { getArticles, getCategories } from "../../lib/api";

const description = "Search Vercel Daily articles by keyword and category.";

export const metadata: Metadata = {
  title: "Search",
  description,
  openGraph: { type: "website", siteName: "Vercel Daily", title: "Search | Vercel Daily", description, url: "/search" },
};

const grid = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

async function SearchControls() {
  return <SearchForm categories={await getCategories()} />;
}

async function Results({ searchParams }: Pick<PageProps<"/search">, "searchParams">) {
  const { q, category } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const cat = typeof category === "string" ? category : "";

  // Keyed so every new search swaps back to the skeleton while it loads.
  return (
    <Suspense key={`${query}|${cat}`} fallback={<ResultsSkeleton />}>
      <ResultList query={query} category={cat} />
    </Suspense>
  );
}

async function ResultList({ query, category }: { query: string; category: string }) {
  const searching = Boolean(query || category);
  const articles = await getArticles(
    searching
      ? { limit: "5", ...(query && { search: query }), ...(category && { category }) }
      : { limit: "6" },
  );

  return (
    <section aria-live="polite">
      <h2 className="mb-6 text-lg font-semibold">
        {searching ? `${articles.length} result${articles.length === 1 ? "" : "s"}` : "Recent articles"}
      </h2>
      {articles.length === 0 ? (
        <p className="rounded-lg border border-dashed border-zinc-300 p-10 text-center text-zinc-500 dark:border-zinc-700">
          No articles match {query ? <>&ldquo;{query}&rdquo;</> : "this filter"}. Try a different keyword or category.
        </p>
      ) : (
        <div className={grid}>
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}

function ResultsSkeleton() {
  return (
    <div className={grid}>
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} className="h-64 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-900" />
      ))}
    </div>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Search</h1>
      <Suspense fallback={<div className="h-11" />}>
        <SearchControls />
      </Suspense>
      <Suspense fallback={<ResultsSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
