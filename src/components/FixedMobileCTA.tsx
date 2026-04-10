import { storeInfo } from "@/data/store";

export default function FixedMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-[#0f0f0d]/95 p-2 backdrop-blur md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${storeInfo.tel?.replace(/-/g, "") ?? ""}`}
          className="rounded bg-[#8b6b3f] px-2 py-3 text-center text-xs text-white"
        >
          電話予約
        </a>
        <a
          href="/access"
          className="rounded border border-white/20 px-2 py-3 text-center text-xs text-[#f5f1e8]"
        >
          アクセス
        </a>
        <a
          href={storeInfo.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded border border-white/20 px-2 py-3 text-center text-xs text-[#f5f1e8]"
        >
          Instagram
        </a>
      </div>
    </div>
  );
}
