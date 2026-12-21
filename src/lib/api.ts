import { cacheLife } from "next/cache";

const API_URL = "https://vercel-daily-news-api.vercel.app/api";
const BYPASS_TOKEN = process.env.VERCEL_PROTECTION_BYPASS;
if (!BYPASS_TOKEN) throw new Error("VERCEL_PROTECTION_BYPASS is not set");

export type ContentBlock =
  | { type: "paragraph" | "blockquote"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "unordered-list" | "ordered-list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: ContentBlock[];
  category: string;
  author: { name: string; avatar: string };
  image: string;
  publishedAt: string;
  featured: boolean;
  tags: string[];
};

export type BreakingNews = {
  id: string;
  headline: string;
  summary: string;
  articleId: string;
  category: string;
  publishedAt: string;
  urgent: boolean;
};

export type Category = { slug: string; name: string; articleCount: number };

async function api<T>(path: string, init?: RequestInit): Promise<T | null> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "x-vercel-protection-bypass": BYPASS_TOKEN!, ...init?.headers },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${init?.method ?? "GET"} ${path} failed: ${res.status}`);
  const json: { data: T } = await res.json();
  return json.data;
}

export async function getArticles(query: Record<string, string>) {
  "use cache";
  cacheLife("hours");
  return (await api<Article[]>(`/articles?${new URLSearchParams(query)}`)) ?? [];
}

export async function getArticle(slugOrId: string) {
  "use cache";
  cacheLife("hours");
  return api<Article>(`/articles/${encodeURIComponent(slugOrId)}`);
}

export async function getCategories() {
  "use cache";
  cacheLife("days");
  return (await api<Category[]>("/categories")) ?? [];
}

// Uncached on purpose: both endpoints change between requests and stream in behind Suspense.
export async function getBreakingNews() {
  return api<BreakingNews>("/breaking-news");
}

export async function getTrending(excludeId: string) {
  return (await api<Article[]>(`/articles/trending?exclude=${excludeId}`)) ?? [];
}

export async function createSubscription() {
  const subscription = await api<{ token: string }>("/subscription/create", { method: "POST" });
  return subscription!.token;
}

export async function setSubscriptionActive(token: string, active: boolean) {
  await api("/subscription", {
    method: active ? "POST" : "DELETE",
    headers: { "x-subscription-token": token },
  });
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
