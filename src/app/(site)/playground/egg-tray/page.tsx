import Link from "next/link";
import { Suspense } from "react";

import EggApp, { MakeForm } from "./EggApp";
import { eggMeta } from "./meta";

import "./egg.css";

export const metadata = eggMeta;

export default function EggTrayPage() {
  return (
    <div className="eg-page">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&display=swap" precedence="default" />
      <nav className="eg-nav">
        <Link href="/playground">← 놀이터</Link>
      </nav>
      <main className="eg-main">
        {/* 친구 이름·생일은 ?n=&b= 에 있다 — useSearchParams 라 Suspense 로 감싸야 정적 페이지로 남는다.
            fallback 은 만들기 화면: 링크 없이 들어온 사람은 JS 전에도 같은 화면을 본다. */}
        <Suspense fallback={<MakeForm />}>
          <EggApp />
        </Suspense>
      </main>
    </div>
  );
}
