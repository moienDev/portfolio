import { getCollection, type CollectionEntry } from "astro:content";

export type NewsEntry = CollectionEntry<"news">;

const base = import.meta.env.BASE_URL;
const normalizedBase = base.endsWith("/") ? base.slice(0, -1) : base;

export function withBase(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
}

export function newsPath(entry: NewsEntry): string {
  return withBase(`/news/${entry.id}`);
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function formatNewsDate(date: Date): string {
  return dateFormatter.format(date);
}

function byDateDesc(a: NewsEntry, b: NewsEntry): number {
  return b.data.pubDate.getTime() - a.data.pubDate.getTime();
}

function byDateAsc(a: NewsEntry, b: NewsEntry): number {
  return a.data.pubDate.getTime() - b.data.pubDate.getTime();
}

export async function getPublishedNews(now: Date = new Date()): Promise<NewsEntry[]> {
  const entries = await getCollection("news");
  return entries
    .filter((entry) => !entry.data.draft && entry.data.pubDate.getTime() <= now.getTime())
    .sort(byDateDesc);
}

export async function getComingSoonNews(now: Date = new Date()): Promise<NewsEntry[]> {
  const entries = await getCollection("news");
  return entries
    .filter((entry) => !entry.data.draft && entry.data.pubDate.getTime() > now.getTime())
    .sort(byDateAsc);
}
