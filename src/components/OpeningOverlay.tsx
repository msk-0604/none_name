"use client";

import { useEffect, useState } from "react";

const KEY = "noname_opened_once";

export default function OpeningOverlay() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const visited = window.sessionStorage.getItem(KEY);
    if (!visited) {
      const showTimer = window.setTimeout(() => setShow(true), 0);
      window.sessionStorage.setItem(KEY, "1");
      const hideTimer = window.setTimeout(() => setShow(false), 1500);
      return () => {
        window.clearTimeout(showTimer);
        window.clearTimeout(hideTimer);
      };
    }
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-[#0f0f0d] text-center">
      <div>
        <p className="text-xs tracking-[0.24em] text-[#d7c8ac]">RESERVATION ONLY</p>
        <p className="mt-4 font-[var(--font-noto-serif-jp)] text-2xl">名もない一折が、記憶に残る。</p>
      </div>
    </div>
  );
}
