import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export async function GET(context) {
  const now = new Date();
  const posts = (await getCollection("news"))
    .filter(
      (entry) => !entry.data.draft && entry.data.pubDate.getTime() <= now.getTime()
    )
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  return rss({
    title: "Moien Abedini — News & Articles",
    description:
      "Notes on building AI products, agentic workflows, and the engineering behind them.",
    site: new URL(`${base}/`, context.site),
    items: posts.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      link: `${base}/news/${entry.id}/`,
      categories: entry.data.tags,
    })),
    customData: `<language>en-us</language>`,
  });
}
