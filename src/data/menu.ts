import type { ProductSection } from "@/types/site";

export const productSections: ProductSection[] = [
  {
    title: "主役商品",
    items: [
      {
        id: "signature-unagi-bento",
        name: "鰻弁当",
        price: "11,000円",
        description:
          "焼きの香りと余韻が立ち上がる、主役の一折。最も美味しい時間を逃さないため、受け取りからの時間も価値として設計しています。",
        image: "/images/unagi-main.png",
        note: "1日10食限定・賞味期限20分。",
        category: "main",
      },
    ],
  },
  {
    title: "予約・受け取りについて",
    items: [
      {
        id: "reservation-rule",
        name: "予約制のご案内",
        description:
          "本商品は完全予約制です。予約条件や詳細は、店舗へご確認ください。",
        category: "info",
        image: "/images/unagi-scene.png",
      },
      {
        id: "takeout-note",
        name: "受け取りのご案内",
        description:
          "受け取り時間に合わせて仕上げるため、時間変更などは事前に店舗へご相談ください。",
        category: "info",
        image: "/images/unagi-cheers.png",
      },
    ],
  },
  {
    title: "ご案内事項",
    items: [
      {
        id: "menu-note",
        name: "掲載情報について",
        description:
          "ドリンク・コース等の詳細は現時点で公開情報を確認できないため掲載していません。",
        note: "詳細は店舗へご確認ください。",
        category: "info",
      },
    ],
  },
];
