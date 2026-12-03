import type { Metadata, Viewport } from "next";

import MyTree from "./MyTree";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1630",
};

const TITLE = "🎄 내 크리스마스 트리";
const DESCRIPTION = "사진 한 장으로 크리스마스 트리를 만들어 카톡으로 보내 보세요.";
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
    <div className="min-h-dvh bg-[linear-gradient(#0a1630,#1b3a5c)]">
      <MyTree />
    </div>
  );
}
