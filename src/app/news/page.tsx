import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FixedMobileCTA from "@/components/FixedMobileCTA";
import SectionTitle from "@/components/SectionTitle";
import { getNewsList } from "@/lib/news";

export const metadata: Metadata = {
  title: "お知らせ",
  description: "営業日程や提供情報などのお知らせ一覧です。",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const newsList = await getNewsList(20);

  return (
    <main className="min-h-screen bg-[#0f0f0d] text-[#f5f1e8]">
      <Header />
      <section className="mx-auto max-w-4xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
        <SectionTitle en="NEWS" ja="お知らせ" />
        <div className="mt-8 grid gap-4">
          {newsList.map((item) => (
            <a
              key={item.id}
              href={`/news/${item.slug}`}
              className="rounded border border-white/15 p-5 transition-colors hover:bg-white/5"
            >
              <p className="text-xs text-[#d7c8ac]">
                {new Date(item.publishedAt).toLocaleDateString("ja-JP")}
              </p>
              <p className="mt-2 text-lg">{item.title}</p>
            </a>
          ))}
        </div>
      </section>
      <Footer />
      <FixedMobileCTA />
    </main>
  );
}
