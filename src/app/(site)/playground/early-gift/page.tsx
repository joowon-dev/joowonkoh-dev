import type { Metadata, Viewport } from "next";

import EarlyGift from "./EarlyGift";

import "./gift.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1d2a4a" };

// 미리보기에는 선물 내용(2시 퇴근)을 적지 않는다 — 단톡방에서 상자를 열기 전에 들통나면 안 된다.
const TITLE = "선물이 도착했어요";
const DESCRIPTION = "톡톡 눌러서 풀어 보세요.";
const URL = "https://joowonkoh.com/playground/early-gift";
/** 이 페이지의 첫 화면을 1200×630 으로 찍은 것. */
const IMAGE = "/og/early-gift/cover.jpg";

/** 팀 단톡방에만 돌리는 감춘 페이지(사이트맵 제외는 next-sitemap.config.js). */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "Joowon Koh",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: IMAGE, width: 1200, height: 630, alt: "눈밭에 놓인 빨간 선물상자" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

export default function EarlyGiftPage() {
  return (
    <div className="gf-page">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&display=swap" precedence="default" />
      <EarlyGift />
    </div>
  );
}
