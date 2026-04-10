import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FixedMobileCTA from "@/components/FixedMobileCTA";
import SectionTitle from "@/components/SectionTitle";
import { productSections } from "@/data/menu";
import type { ProductSection } from "@/types/site";

export const metadata: Metadata = {
  title: "一折の詳細",
  description: "11,000円の鰻弁当を中心に、予約・受け取り情報をまとめています。",
  alternates: { canonical: "/menu" },
};

function ProductBlock({ section }: { section: ProductSection }) {
  return (
    <section className="py-10 md:py-14">
      <h2 className="font-[var(--font-noto-serif-jp)] text-2xl md:text-3xl">{section.title}</h2>
      <div className="mt-6 space-y-5">
        {section.items.map((item) => (
          <article key={item.id} className="rounded border border-white/15 p-5">
            <div className="grid gap-4 md:grid-cols-[220px_1fr]">
              <div>
                <Image
                  src={item.image ?? "/images/unagi-main.png"}
                  alt={item.name}
                  width={1000}
                  height={800}
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl">{item.name}</h3>
                {item.price ? (
                  <p className="mt-2 text-[#d7c8ac]">{item.price}</p>
                ) : (
                  <p className="mt-2 text-sm text-[#efe4d3]/85">詳細は店舗へご確認ください。</p>
                )}
                {item.description && <p className="mt-3 leading-7">{item.description}</p>}
                {item.note && <p className="mt-3 text-sm text-[#efe4d3]/85">{item.note}</p>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-[#0f0f0d] text-[#f5f1e8]">
      <Header />
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
        <SectionTitle en="MENU" ja="一折の価値を、まっすぐに。" />
        <p className="mt-6 max-w-3xl leading-8 text-[#efe4d3]/90">
          多くを並べず、ひとつを研ぎ澄ます。予約前に必要な情報だけを、明確にお伝えします。
        </p>
        {productSections.map((section) => (
          <ProductBlock key={section.title} section={section} />
        ))}
      </div>
      <Footer />
      <FixedMobileCTA />
    </main>
  );
}
