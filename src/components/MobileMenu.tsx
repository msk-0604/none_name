"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { storeInfo } from "@/data/store";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!panelRef.current) return;
    if (open) {
      gsap.to(panelRef.current, { x: 0, duration: 0.32, ease: "power2.out" });
      document.body.style.overflow = "hidden";
    } else {
      gsap.to(panelRef.current, { x: "100%", duration: 0.28, ease: "power2.in" });
      document.body.style.overflow = "";
    }
  }, [open]);

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
      <button
        className={`absolute inset-0 bg-black/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        aria-label="メニューを閉じる"
        onClick={onClose}
      />
      <aside
        ref={panelRef}
        className="absolute right-0 top-0 h-full w-[82%] translate-x-full bg-[#171512] p-6"
      >
        <button onClick={onClose} className="mb-8 text-sm text-[#d7c8ac]">
          閉じる
        </button>
        <nav className="flex flex-col gap-5 text-lg">
          <Link href="/" onClick={onClose}>
            トップ
          </Link>
          <Link href="/concept" onClick={onClose}>
            思想
          </Link>
          <Link href="/menu" onClick={onClose}>
            一折について
          </Link>
          <Link href="/news" onClick={onClose}>
            お知らせ
          </Link>
          <Link href="/access" onClick={onClose}>
            店舗情報
          </Link>
          <a
            href={`tel:${storeInfo.tel?.replace(/-/g, "") ?? ""}`}
            onClick={onClose}
            className="mt-2 rounded-full bg-[#8b6b3f] px-4 py-3 text-center text-white"
          >
            お電話で予約
          </a>
        </nav>
      </aside>
    </div>
  );
}
