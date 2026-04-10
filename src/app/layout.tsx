import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const notoSerif = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "名前の無いうなぎ屋 | 大阪・堂島の完全予約制うなぎ専門店",
    template: "%s | 名前の無いうなぎ屋",
  },
  description:
    "大阪・堂島の完全予約制うなぎ専門店。1日10食限定、賞味期限20分。名もない一折に、記憶に残る体験を。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSans.variable} ${notoSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[var(--font-noto-sans-jp)]">
        {children}
      </body>
    </html>
  );
}
