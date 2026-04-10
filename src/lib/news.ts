import { microcmsClient } from "@/lib/microcms";
import type { NewsItem } from "@/types/news";

type MicroCMSNews = {
  id: string;
  title: string;
  slug: string;
  publishedAt: string;
  body?: string;
};

const fallbackNews: NewsItem[] = [
  {
    id: "fallback-1",
    title: "営業デモサイト公開のお知らせ",
    slug: "demo-site-open",
    publishedAt: "2026-04-10T00:00:00.000Z",
    body: "こちらはmicroCMS未接続時の表示です。公開情報は随時更新予定です。",
  },
];

export async function getNewsList(limit = 3): Promise<NewsItem[]> {
  if (!microcmsClient) return fallbackNews.slice(0, limit);

  const data = await microcmsClient.getList<MicroCMSNews>({
    endpoint: "news",
    queries: { limit, orders: "-publishedAt" },
  });

  return data.contents.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    publishedAt: item.publishedAt,
    body: item.body,
  }));
}

export async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  const list = await getNewsList(50);
  return list.find((item) => item.slug === slug) ?? null;
}
