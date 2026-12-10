import type { Metadata } from "next";

export const BASE = "https://joowonkoh.com/playground/sunchae";
export const DESCRIPTION = "질문 12개로 알아보는 나의 알바력. 숫자가 클수록 장인이에요. 친구랑 몇 순채인지 비교해 보세요.";

/** 감춘 페이지 공통 메타. 실명은 넣지 않는다(제목·설명·그림 모두). 사이트맵 제외는 next-sitemap.config.js. */
export function sunchaeMeta({ title, url, image, alt }: { title: string; url: string; image: string; alt: string }): Metadata {
  return {
    title,
    description: DESCRIPTION,
    alternates: { canonical: url },
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: "Joowon Koh",
      title,
      description: DESCRIPTION,
      url,
      images: [{ url: image, width: 1200, height: 630, alt }],
    },
    twitter: { card: "summary_large_image", title, description: DESCRIPTION, images: [image] },
  };
}
