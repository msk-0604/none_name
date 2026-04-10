import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FixedMobileCTA from "@/components/FixedMobileCTA";
import { getNewsBySlug, getNewsList } from "@/lib/news";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const list = await getNewsList(50);
  return list.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return { title: "お知らせ詳細" };
  return {
    title: article.title,
    description: `${article.title}のお知らせ詳細です。`,
    alternates: { canonical: `/news/${article.slug}` },
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  return (
    <main className="min-h-screen bg-[#0f0f0d] text-[#f5f1e8]">
      <Header />
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
        <p className="text-xs text-[#d7c8ac]">
          {new Date(article.publishedAt).toLocaleDateString("ja-JP")}
        </p>
        <h1 className="mt-4 font-[var(--font-noto-serif-jp)] text-3xl leading-tight md:text-4xl">
          {article.title}
        </h1>
        <div className="mt-8 leading-8 text-[#efe4d3]/90">
          {article.body ?? "詳細は店舗へご確認ください。"}
        </div>
        <Link href="/news" className="mt-8 inline-block text-sm underline">
          お知らせ一覧へ戻る
        </Link>
      </article>
      <Footer />
      <FixedMobileCTA />
    </main>
  );
}
