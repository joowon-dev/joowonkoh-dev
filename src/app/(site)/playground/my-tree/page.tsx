import type { Metadata, Viewport } from "next";
import { Suspense } from "react";

import Entry from "./Entry";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5a0f18",
};

// 카톡 미리보기는 트리마다 같은 문구. 정적 페이지라 ?t= 마다 바꿀 수 없다.
// 설명은 일부러 없다 — 카톡 카드에 제목만 뜨게.
const TITLE = "내 크리스마스 트리야";
const URL = "https://joowonkoh.com/playground/my-tree";
const OG_IMAGE = "/og/my-tree.jpg";

export const metadata: Metadata = {
  title: TITLE,
  // 사이트 기본 설명이 상속되지 않게 비운다
  description: null,
  alternates: { canonical: URL },
  // 감춘 페이지. 사이트맵 제외는 next-sitemap.config.js 에.
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "Joowon Koh",
    title: TITLE,
    description: null,
    url: URL,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "사람 여섯이 1·2·3 으로 쌓인 크리스마스 트리" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    images: [OG_IMAGE],
  },
};

export default function MyTreePage() {
  return (
    // 사이트 머리글·여백 위를 통째로 덮는 전체 화면(막대과자 게임과 같은 방식).
    <div className="fixed inset-0 z-[60] overflow-hidden overscroll-none bg-[radial-gradient(ellipse_at_top,#8c1a26,#4a0b13_70%)] [-webkit-tap-highlight-color:transparent]">
      {/* 제목·메시지 글꼴. 캔버스도 이 이름(Gaegu)으로 그린다. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Gaegu:wght@700&display=swap"
        precedence="default"
      />
      <style>{`.mt-tree-title{font-family:Gaegu,"Apple SD Gothic Neo",sans-serif;font-weight:700}`}</style>
      <Suspense fallback={null}>
        <Entry />
      </Suspense>
    </div>
  );
}
