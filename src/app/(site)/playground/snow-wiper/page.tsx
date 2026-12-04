import type { Metadata, Viewport } from "next";

import SnowWiper from "./SnowWiper";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#14161d",
};

const TITLE = "눈 위에 낙서 — 와이퍼로 싹";
const DESCRIPTION = "차 앞유리에 쌓인 눈에 손가락으로 그림을 그리고, 와이퍼를 누르면 다시 평평하게 덮여요.";
const URL = "https://joowonkoh.com/playground/snow-wiper";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "Joowon Koh",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
  },
};

export default function SnowWiperPage() {
  return (
    // 사이트 머리글까지 덮는 전체 화면(내가 크리스마스 트리와 같은 방식).
    <div className="fixed inset-0 z-[60] overflow-hidden overscroll-none bg-[#e9eff8] [-webkit-tap-highlight-color:transparent]">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=swap" precedence="default" />
      <style>{`
        .sw-font{font-family:Jua,"Apple SD Gothic Neo",sans-serif}
        .sw-hint{animation:sw-bob 2.4s ease-in-out infinite}
        @keyframes sw-bob{50%{transform:translate(-50%,-6px)}}
        .sw-swing{transform-origin:50% 92%;animation:sw-swing .55s ease-in-out infinite alternate}
        @keyframes sw-swing{to{transform:rotate(90deg)}}
      `}</style>
      <SnowWiper />
    </div>
  );
}
