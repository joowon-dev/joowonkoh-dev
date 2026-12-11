import { Suspense } from "react";

import { BASE, sunchaeMeta } from "./meta";
import Quiz, { Intro } from "./Quiz";
import Shell from "./Shell";

export const metadata = sunchaeMeta({
  title: "나는 몇 순채? — 알바 장인 테스트",
  url: BASE,
  image: "/og/sunchae/cover.jpg",
  alt: "뒤집개를 든 식빵 알바생과 「나는 몇 순채?」",
});

export default function SunchaePage() {
  return (
    <Shell>
      {/* ?from= 을 읽느라 useSearchParams 를 쓴다 — 정적 페이지로 남기려면 Suspense 가 있어야 한다.
          fallback 은 시작 화면 — 미리 만든 HTML 에도 시작 화면이 들어가 JS 전에 빈칸이 안 된다. */}
      <Suspense fallback={<Intro />}>
        <Quiz />
      </Suspense>
    </Shell>
  );
}
