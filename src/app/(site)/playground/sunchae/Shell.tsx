import Link from "next/link";
import type { ReactNode } from "react";

import "./sunchae.css";

/** 사이트 헤더 없이 화면을 채우는 틀. 본 페이지와 결과 페이지가 같이 쓴다. */
export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="sc-page flex min-h-[100dvh] flex-col">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=swap" precedence="default" />
      <nav className="px-4 pt-4">
        <Link href="/playground" className="sc-display text-[15px] opacity-60">
          ← 놀이터
        </Link>
      </nav>
      <main className="mx-auto w-full max-w-[440px] flex-1 px-4 pt-4 pb-10">
        <header className="mb-6 text-center">
          <p className="sc-display text-[15px] text-[#e8572f]">알바 장인 테스트</p>
          <h1 className="sc-display text-[42px] leading-tight">
            <Link href="/playground/sunchae">나는 몇 순채?</Link>
          </h1>
        </header>
        {children}
      </main>
      <p className="mx-auto max-w-[40ch] px-4 pb-6 text-center text-[12px] leading-relaxed opacity-55 break-keep">
        영상 속 이순채 님께 반한 팬이 만든 놀이예요. 본인·매장과 관계없어요.
      </p>
    </div>
  );
}
