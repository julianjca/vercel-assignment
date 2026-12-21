import { notFound } from "next/navigation";
import { Suspense } from "react";
import ArticleBody, { ArticleBodySkeleton } from "../../../components/article-body";
import { getArticle } from "../../../lib/api";

async function FullArticle({ params }: Pick<PageProps<"/articles/[slug]">, "params">) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  return <ArticleBody blocks={article.content} />;
}

// Only subscribers reach this page; src/proxy.ts rewrites everyone else to ./paywall.
export default function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  return (
    <Suspense fallback={<ArticleBodySkeleton />}>
      <FullArticle params={params} />
    </Suspense>
  );
}
