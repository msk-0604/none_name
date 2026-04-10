import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FixedMobileCTA from "@/components/FixedMobileCTA";
import SectionTitle from "@/components/SectionTitle";
import { mapQuery, storeInfo } from "@/data/store";

export const metadata: Metadata = {
  title: "店舗情報・アクセス",
  description: "大阪府大阪市北区堂島2-1-40。営業時間11:00 - 20:00。",
  alternates: { canonical: "/access" },
};

export default function AccessPage() {
  return (
    <main className="min-h-screen bg-[#0f0f0d] text-[#f5f1e8]">
      <Header />
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
        <SectionTitle en="ACCESS" ja="店舗情報" />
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
            <dt className="text-[#d7c8ac]">Instagram</dt>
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
            className="h-[360px] w-full rounded border border-white/15"
          />
        </div>
      </section>
      <Footer />
      <FixedMobileCTA />
    </main>
  );
}
