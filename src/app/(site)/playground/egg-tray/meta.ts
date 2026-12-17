import type { Metadata } from "next";

import { BASE } from "./link";

const TITLE = "계란 한판 진행률 — 서른 된 친구 놀리기";
const DESCRIPTION = "계란 한판은 30알, 나이도 30살이면 한판. 친구 생일을 넣으면 한판이 몇 % 찼는지 소수점 일곱째 자리까지 세어 드려요.";
const IMAGE = "/og/egg-tray/cover.jpg";

/** 감춘 페이지(noindex·사이트맵 제외는 next-sitemap.config.js). 링크마다 같은 미리보기 — 생일은 그림에 안 넣는다. */
export const eggMeta: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: BASE },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "Joowon Koh",
    title: TITLE,
    description: DESCRIPTION,
    url: BASE,
    images: [{ url: IMAGE, width: 1200, height: 630, alt: "계란 30알이 든 계란판과 「너 지금 몇 %야?」" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};
