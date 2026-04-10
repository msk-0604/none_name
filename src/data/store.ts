import type { StoreInfo } from "@/types/site";

export const storeInfo: StoreInfo = {
  name: "名前の無いうなぎ屋",
  address: "大阪府大阪市北区堂島2-1-40",
  area: ["大阪・堂島", "渡辺橋", "北新地", "西梅田"],
  openHours: "11:00 - 20:00",
  reservation: {
    isRequired: true,
    note: "完全予約制です。詳細は店舗へご確認ください。",
  },
  instagramUrl:
    "https://www.instagram.com/noname_unagi?igsh=MTN4eHI4ZzA1Mm84MA%3D%3D&utm_source=qr",
};

export const mapQuery = encodeURIComponent(storeInfo.address);
