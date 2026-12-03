import type { Metadata, Viewport } from "next";
import { Suspense } from "react";

import Entry from "./Entry";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5a0f18",
};

// 카톡 미리보기는 트리마다 같은 문구. 정적 페이지라 ?t= 마다 바꿀 수 없다.
const TITLE = "🎄 크리스마스 트리가 도착했어요";
const DESCRIPTION = "눌러서 열어 보세요.";
const URL = "https://joowonkoh.com/playground/my-tree";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  // 감춘 페이지. 사이트맵 제외는 next-sitemap.config.js 에.
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "Joowon Koh",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
  },
};

export default function MyTreePage() {
  return (
    // 사이트 머리글·여백 위를 통째로 덮는 전체 화면(막대과자 게임과 같은 방식).
    <div className="fixed inset-0 z-[60] overflow-y-auto overscroll-none bg-[radial-gradient(ellipse_at_top,#8c1a26,#4a0b13_70%)] [-webkit-tap-highlight-color:transparent]">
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
