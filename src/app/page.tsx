import type { Metadata } from "next";
import { Suspense } from "react";
import ArticleCard from "../components/article-card";
import BreakingNews, { BreakingNewsSkeleton } from "../components/breaking-news";
import Hero from "../components/hero";
import { getArticles } from "../lib/api";

const description = "The latest Vercel product news, engineering deep dives, and customer stories.";

export const metadata: Metadata = {
  title: { absolute: "Vercel Daily — News for people who ship on the web" },
  description,
  openGraph: { type: "website", siteName: "Vercel Daily", title: "Vercel Daily", description, url: "/" },
};

export default async function Home() {
  const featured = await getArticles({ featured: "true", limit: "6" });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col px-4 pt-6 pb-16">
      <Suspense fallback={<BreakingNewsSkeleton />}>
        <BreakingNews />
      </Suspense>
      <Hero story={featured[0]} />
      <section id="featured" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-semibold">Featured articles</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
