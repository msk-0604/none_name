import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FixedMobileCTA from "@/components/FixedMobileCTA";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "思想",
  description: "名前の無いうなぎ屋が一品に込める体験価値について。",
  alternates: { canonical: "/concept" },
};

export default function ConceptPage() {
  return (
    <main className="min-h-screen bg-[#0f0f0d] text-[#f5f1e8]">
      <Header />
      <section className="mx-auto max-w-4xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
        <SectionTitle en="CONCEPT" ja="なぜ、一品だけなのか。" />
        <div className="mt-8 space-y-6 leading-8 text-[#efe4d3]/90">
          <p>
            ただ満腹になるためではなく、記憶に残る一食のために。
            「名前の無いうなぎ屋」は、一折に集中することで味の輪郭を磨きます。
          </p>
          <p>
            1日10食限定、賞味期限20分、完全予約制。
            限定感そのものが目的ではなく、体験品質を守るための設計です。
          </p>
          <p>
            情報を増やしすぎないのは、受け取る瞬間の余白を守るため。
            静かな緊張感ごと、味わっていただくための店です。
          </p>
        </div>
      </section>
      <Footer />
      <FixedMobileCTA />
    </main>
  );
}
