import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import FixedMobileCTA from "@/components/FixedMobileCTA";
import Footer from "@/components/Footer";
import OpeningOverlay from "@/components/OpeningOverlay";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { getNewsList } from "@/lib/news";
import { mapQuery, storeInfo } from "@/data/store";

export const metadata: Metadata = {
  title: "大阪・堂島の完全予約制うなぎ専門店",
  description:
    "大阪 堂島・渡辺橋・北新地・西梅田エリア。1日10食限定、賞味期限20分の特別な鰻弁当。",
  alternates: { canonical: "/" },
  openGraph: {
    title: "名前の無いうなぎ屋",
    description: "予約して味わう、静かな贅沢。",
    images: ["/images/unagi-main.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Restaurant", "LocalBusiness"],
  name: "名前の無いうなぎ屋",
  address: {
    "@type": "PostalAddress",
    streetAddress: "堂島2-1-40",
    addressLocality: "大阪市北区",
    addressRegion: "大阪府",
    addressCountry: "JP",
  },
  openingHours: "11:00-20:00",
  servesCuisine: "うなぎ",
  areaServed: ["大阪", "堂島", "渡辺橋", "北新地", "西梅田"],
  sameAs: [storeInfo.instagramUrl],
};

export default async function Home() {
  const newsList = await getNewsList(3);

  return (
    <main className="bg-[#0f0f0d] text-[#f5f1e8]">
      <OpeningOverlay />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <section className="relative overflow-hidden">
        <Image
          src="/images/unagi-scene.png"
          alt="桜と一折の鰻弁当"
          width={1600}
          height={1200}
          priority
          className="h-[74svh] w-full object-cover md:h-[88svh]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-[#0f0f0d]" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-20">
          <p className="text-xs tracking-[0.24em] text-[#d7c8ac]">DOJIMA / RESERVATION ONLY</p>
          <h1 className="mt-4 max-w-3xl font-[var(--font-noto-serif-jp)] text-3xl leading-tight md:text-5xl">
            ひと折に、すべてを込めて。
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#efe4d3]/90 md:text-base">
            1日10食限定、賞味期限20分、完全予約制。
            <br />
            名を飾らず、記憶だけを残す体験を。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`tel:${storeInfo.tel?.replace(/-/g, "") ?? ""}`}
              className="rounded-full bg-[#8b6b3f] px-5 py-3 text-sm text-white"
            >
              お電話で予約
            </a>
            <a href="/menu" className="rounded-full border border-white/30 px-5 py-3 text-sm">
              一折の詳細を見る
            </a>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionTitle en="CONCEPT" ja="数を作らない。記憶を作る。" />
          <p className="mt-6 max-w-3xl leading-8 text-[#efe4d3]/90">
            多くを並べない。だから、焼きの香り、口ほどけ、受け取る時間まで整う。
            これは日常の食事ではなく、今しか味わえない体験のための一折です。
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
          <div className="grid gap-8 md:grid-cols-2">
            <Image
              src="/images/unagi-main.png"
              alt="主役の鰻弁当"
              width={1200}
              height={1200}
              className="aspect-square w-full rounded-sm object-cover"
            />
            <div className="self-center">
              <SectionTitle en="SIGNATURE" ja="香りが立つ、その瞬間が食べどき。" />
              <p className="mt-6 leading-8 text-[#efe4d3]/90">
                最も美味しい時間が短いからこそ、予約して迎える価値がある。
                その緊張感まで含めて、完成する一折です。
              </p>
              <a
                href="/menu"
                className="mt-8 inline-block rounded-full border border-white/30 px-5 py-3 text-sm"
              >
                受け取り情報を見る
              </a>
            </div>
          </div>
        </section>
      </Reveal>

      <section className="bg-[#171512]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <SectionTitle en="VALUE" ja="限定は演出ではなく、品質のために。" />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              "1日10食限定",
              "賞味期限20分",
              "完全予約制",
              "11,000円の鰻弁当のみ",
              "ミシュラン星付き料理人監修",
              "1年後に閉店予定の希少性",
            ].map((item) => (
              <li key={item} className="rounded border border-white/15 p-5 text-sm md:text-base">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionTitle en="SCENE" ja="贈る理由まで、美しく整う。" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            "自分へのご褒美に",
            "大切な人への手土産に",
            "記憶に残る特別な昼時間に",
          ].map((scene) => (
            <div key={scene} className="rounded border border-white/15 p-5">
              <p>{scene}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionTitle en="NEWS" ja="いまの情報を、静かに更新。" />
        <div className="mt-8 grid gap-4">
          {newsList.map((item) => (
            <Link
              key={item.id}
              href={`/news/${item.slug}`}
              className="rounded border border-white/15 p-5 transition-colors hover:bg-white/5"
            >
              <p className="text-xs text-[#d7c8ac]">
                {new Date(item.publishedAt).toLocaleDateString("ja-JP")}
              </p>
              <p className="mt-2">{item.title}</p>
            </Link>
          ))}
          <Link href="/news" className="mt-2 text-sm underline">
            お知らせを見る
          </Link>
        </div>
      </section>

      <section id="reserve" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionTitle en="ACCESS" ja="迷わず辿り着ける、予約の最終確認。" />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <dl className="grid gap-3 text-sm md:grid-cols-[140px_1fr] md:text-base">
            <dt className="text-[#d7c8ac]">店名</dt>
            <dd>{storeInfo.name}</dd>
            <dt className="text-[#d7c8ac]">住所</dt>
            <dd>{storeInfo.address}</dd>
            <dt className="text-[#d7c8ac]">営業時間</dt>
            <dd>{storeInfo.openHours}</dd>
            <dt className="text-[#d7c8ac]">予約</dt>
            <dd>{storeInfo.reservation.note}</dd>
            <dt className="text-[#d7c8ac]">電話番号</dt>
            <dd>
              <a href={`tel:${storeInfo.tel?.replace(/-/g, "") ?? ""}`} className="underline">
                {storeInfo.tel}
              </a>
            </dd>
            <dt className="text-[#d7c8ac]">SNS</dt>
            <dd>
              <a href={storeInfo.instagramUrl} target="_blank" rel="noreferrer" className="underline">
                Instagramを見る
              </a>
            </dd>
          </dl>
          <iframe
            title="名前の無いうなぎ屋 地図"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            loading="lazy"
            className="h-[280px] w-full rounded border border-white/10"
          />
        </div>
      </section>

      <Footer />
      <FixedMobileCTA />
    </main>
  );
}
