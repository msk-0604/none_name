import { storeInfo } from "@/data/store";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#171512]">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-[var(--font-noto-serif-jp)] text-lg">{storeInfo.name}</p>
            <p className="mt-3 text-sm text-[#efe4d3]/85">{storeInfo.address}</p>
            <p className="mt-1 text-sm text-[#efe4d3]/85">{storeInfo.openHours}</p>
          </div>
          <nav className="flex flex-col gap-2 text-sm">
            <Link href="/concept">思想</Link>
            <Link href="/menu">一折について</Link>
            <Link href="/news">お知らせ</Link>
            <Link href="/access">店舗情報</Link>
          </nav>
          <div className="space-y-2 text-sm">
            <a
              href={`tel:${storeInfo.tel?.replace(/-/g, "") ?? ""}`}
              className="inline-block rounded-full bg-[#8b6b3f] px-4 py-2 text-white"
            >
              お電話で予約する
            </a>
            <div>
              <a href={storeInfo.instagramUrl} target="_blank" rel="noreferrer" className="underline">
                Instagramはこちら
              </a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs text-[#efe4d3]/70">
          © {new Date().getFullYear()} 名前の無いうなぎ屋. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
