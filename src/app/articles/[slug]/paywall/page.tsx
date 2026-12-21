import { notFound } from "next/navigation";
import { Suspense } from "react";
import ArticleBody, { ArticleBodySkeleton } from "../../../../components/article-body";
import SubscribeButton from "../../../../components/subscribe-button";
import { getArticle } from "../../../../lib/api";

async function Teaser({ params }: Pick<PageProps<"/articles/[slug]/paywall">, "params">) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  const teaser = article.content.find((block) => block.type === "paragraph");
  if (!teaser) return null;

  return (
    <div className="relative max-h-40 overflow-hidden">
      <ArticleBody blocks={[teaser]} />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--background)]" />
    </div>
  );
}

export default function PaywallPage({ params }: PageProps<"/articles/[slug]/paywall">) {
  return (
    <>
      <Suspense fallback={<ArticleBodySkeleton lines={3} />}>
        <Teaser params={params} />
      </Suspense>
      <div className="flex flex-col items-start gap-4 rounded-lg border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="text-xl font-semibold">Subscribe to keep reading</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Get full access to every Vercel Daily article. It&apos;s free, and you can unsubscribe at any time.
        </p>
        <SubscribeButton subscribed={false} />
      </div>
    </>
  );
}
