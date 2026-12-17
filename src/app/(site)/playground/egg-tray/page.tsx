import Link from "next/link";
import { Suspense } from "react";

import EggApp, { MakeForm } from "./EggApp";
import { eggMeta } from "./meta";

import "./egg.css";

export const metadata = eggMeta;

export default function EggTrayPage() {
  return (
    <div className="eg-page flex min-h-[100dvh] flex-col">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=swap" precedence="default" />
      <nav className="px-4 pt-4">
        <Link href="/playground" className="eg-display text-[15px] opacity-60">
          ← 놀이터
        </Link>
      </nav>
      <main className="mx-auto w-full max-w-[440px] flex-1 px-4 pt-4 pb-10">
        <header className="mb-6 text-center">
          <p className="eg-display text-[15px] text-[#d9391c]">서른 된 친구 놀리기</p>
          <h1 className="eg-display text-[42px] leading-tight">
            <Link href="/playground/egg-tray">계란 한판 진행률</Link>
          </h1>
        </header>
        {/* 친구 이름·생일은 ?n=&b= 에 있다 — useSearchParams 라 Suspense 로 감싸야 정적 페이지로 남는다.
            fallback 은 만들기 화면: 링크 없이 들어온 사람은 JS 전에도 같은 화면을 본다. */}
        <Suspense fallback={<MakeForm />}>
          <EggApp />
        </Suspense>
      </main>
      <p className="mx-auto max-w-[40ch] px-4 pb-6 text-center text-[12px] leading-relaxed opacity-55 break-keep">
        생일은 링크 안에만 들어 있고 어디에도 저장하지 않아요. 계란값은 대충이에요.
      </p>
    </div>
  );
}
