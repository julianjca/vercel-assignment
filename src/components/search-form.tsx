"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import type { Category } from "../lib/api";

const MIN_CHARS = 3;
const DEBOUNCE_MS = 300;

export default function SearchForm({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [isPending, startTransition] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Resync only on URL changes this form didn't make, so a landing search can't overwrite typing.
  const urlKey = searchParams.toString();
  const [seenKey, setSeenKey] = useState(urlKey);
  const [pushedKey, setPushedKey] = useState(urlKey);
  if (urlKey !== seenKey) {
    setSeenKey(urlKey);
    if (urlKey !== pushedKey) {
      setPushedKey(urlKey);
      setQuery(searchParams.get("q") ?? "");
      setCategory(searchParams.get("category") ?? "");
    }
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  function search(nextQuery: string, nextCategory: string) {
    clearTimeout(timer.current);
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextCategory) params.set("category", nextCategory);
    setPushedKey(params.toString());
    startTransition(() => router.replace(params.size ? `/search?${params}` : "/search", { scroll: false }));
  }

  function onQueryChange(value: string) {
    setQuery(value);
    clearTimeout(timer.current);
    if (!value.trim()) search("", category);
    else if (value.trim().length >= MIN_CHARS) timer.current = setTimeout(() => search(value, category), DEBOUNCE_MS);
  }

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        search(query, category);
      }}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <label className="relative flex-1">
        <span className="sr-only">Search articles</span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search articles…"
          className="h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-base outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950"
        />
        {isPending && (
          <span role="status" className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-zinc-500">
            Searching…
          </span>
        )}
      </label>
      <label>
        <span className="sr-only">Category</span>
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            search(query, e.target.value);
          }}
          className="h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-base sm:w-48 dark:border-zinc-700 dark:bg-zinc-950"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="h-11 cursor-pointer rounded-md bg-zinc-900 px-5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Search
      </button>
    </form>
  );
}
