"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import { storeInfo } from "@/data/store";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#0f0f0d]/90 backdrop-blur"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
          <Link href="/" className="font-[var(--font-noto-serif-jp)] text-sm tracking-[0.15em]">
            名前の無いうなぎ屋
          </Link>

          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link href="/concept">思想</Link>
            <Link href="/menu">一折について</Link>
            <Link href="/news">お知らせ</Link>
            <Link href="/access">店舗情報</Link>
            <a
              href={`tel:${storeInfo.tel?.replace(/-/g, "") ?? ""}`}
              className="rounded-full bg-[#8b6b3f] px-4 py-2 text-sm text-white"
            >
              お電話で予約
            </a>
          </nav>

          <button
            type="button"
            aria-label="メニューを開く"
            className="grid h-10 w-10 place-items-center md:hidden"
            onClick={() => setOpen(true)}
          >
            <span className="block h-[2px] w-6 bg-white" />
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
