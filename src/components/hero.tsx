import Image from "next/image";
import Link from "next/link";
import { formatDate, type Article } from "../lib/api";

export default function Hero({ story }: { story: Article }) {
  return (
    <section className="grid w-full items-center gap-8 py-10 md:grid-cols-2 md:py-16">
      <div className="flex flex-col items-start">
        <span className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Vercel Daily
        </span>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          News and insights for people who ship on the web.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          Product changes, engineering deep dives, and customer stories from across the Vercel ecosystem.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#featured"
            className="rounded-md bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Read the latest
          </a>
          <Link
            href="/search"
            className="rounded-md border border-zinc-300 px-5 py-2.5 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            Search articles
          </Link>
        </div>
      </div>
      <Link href={`/articles/${story.slug}`} className="group flex flex-col gap-3">
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900">
          <Image
            src={story.image}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <span className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Featured · {formatDate(story.publishedAt)}
        </span>
        <span className="text-lg font-semibold leading-snug group-hover:underline">{story.title}</span>
      </Link>
    </section>
  );
}
