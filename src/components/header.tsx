import Link from "next/link";
import { Suspense } from "react";
import { isSubscribed } from "../lib/subscription";
import SubscribeButton from "./subscribe-button";

async function SubscriptionStatus() {
  return <SubscribeButton subscribed={await isSubscribed()} />;
}

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/85 backdrop-blur dark:border-zinc-800 dark:bg-black/85">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <svg viewBox="0 0 1155 1000" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d="m577.3 0 577.4 1000H0z" />
          </svg>
          Vercel SWAG
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white">
            Home
          </Link>
          <Link href="/search" className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white">
            Search
          </Link>
          <Suspense fallback={<span className="h-8 w-24" />}>
            <SubscriptionStatus />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
