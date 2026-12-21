"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { subscribe, unsubscribe } from "../app/actions";

export default function SubscribeButton({ subscribed }: { subscribed: boolean }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function toggle() {
    startTransition(async () => {
      await (subscribed ? unsubscribe() : subscribe());
      // The proxy picks the paywalled or full article per request, so re-request the current URL.
      router.refresh();
    });
  }

  if (subscribed) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800 sm:inline dark:bg-emerald-950 dark:text-emerald-300">
          Subscribed
        </span>
        <button
          type="button"
          onClick={toggle}
          disabled={isPending}
          className="cursor-pointer rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium hover:bg-zinc-100 disabled:opacity-60 dark:border-zinc-700 dark:hover:bg-zinc-900"
        >
          {isPending ? "Updating…" : "Unsubscribe"}
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={isPending}
      className="cursor-pointer rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-60 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
    >
      {isPending ? "Subscribing…" : "Subscribe"}
    </button>
  );
}
