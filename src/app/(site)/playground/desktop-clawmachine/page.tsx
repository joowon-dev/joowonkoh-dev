import type { Metadata } from "next";

import "./claw.css";
import Demo from "./Demo";
import Download from "./Download";
import Faq from "./Faq";
import { LATEST } from "./releases";

const TITLE = "바탕화면 인형뽑기 — 바탕화면 바닥이 인형뽑기 기계가 돼요 (맥 · 윈도우)";
const DESCRIPTION =
  "좋아하는 캐릭터 그림을 넣으면 배경을 지워 인형으로 만들어 화면 바닥에 떨어뜨려요. 놀기 키를 누르고 ← → 로 집게를 옮겨 ↓ 로 뽑으면 오른쪽 꺼내는 곳으로 나와요. 단축키 하나로 바로 숨겨요. 맥과 윈도우 모두 무료.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://joowonkoh.com/playground/desktop-clawmachine" },
  // 내비에서 감춘 항목이다(큐피트·트리 페이지와 같다). 사이트맵 제외는 next-sitemap.config.js 에.
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "Joowon Koh",
    title: TITLE,
    description: DESCRIPTION,
    url: "https://joowonkoh.com/playground/desktop-clawmachine",
  },
};

const RULES: { head: string; body: string }[] = [
  { head: "내 캐릭터가 인형으로", body: "그림을 넣으면 배경을 지워 인형으로 만들어 바닥에 떨어뜨려요. 지우개와 되살리기 붓으로 다듬을 수 있어요." },
  { head: "좌우로 옮겨서 뽑기", body: "⌥⇧C(윈도우는 Alt+Shift+C)로 놀기를 켜고 ← → 로 집게를 옮겨 ↓ 로 내려요. 잡으면 집게가 꺼내는 곳까지 옮겨 줘요." },
  { head: "진짜 기계처럼", body: "잘 노려도 셋에 하나쯤 잡히고, 옮기다 빠지기도 해요. 메뉴에서 「후하게」로 바꾸면 열에 아홉은 잡혀요." },
  { head: "뽑은 건 컬렉션에", body: "오른쪽 꺼내는 곳을 누르면 뽑은 인형이 모여 있어요. 「다시 넣기」로 기계에 돌려보내 또 뽑을 수 있어요." },
  { head: "단축키 하나로 숨기기", body: "⌥⇧H(Alt+Shift+H) 한 번이면 기계가 통째로 사라지고, 다시 누르면 그 자리에 돌아와요." },
  { head: "일은 그대로", body: "클릭은 밑의 앱으로 통과하고, 방향키는 노는 동안에만 가져가요. 인형이 가라앉으면 그리기를 멈춰요." },
];

export default function DesktopClawPage() {
  return (
    <div className="cm-page">
      {/* 제목 글꼴. React 가 head 로 올려 준다. 이 페이지에서만 쓰는 글꼴이라 일부러 여기서 부른다. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Gaegu:wght@700&display=swap"
        precedence="default"
      />

      <header className="pt-6">
        <h1 className="cm-display text-[44px] leading-[1.15] md:text-[60px] break-keep">
          바탕화면 바닥이
          <br />
          <span className="rounded-[10px] bg-[#ffd66b] px-2">인형뽑기</span> 기계예요
        </h1>
        <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.75] text-[#222]/75 break-keep">
          좋아하는 캐릭터 그림을 넣으면 배경을 지워 인형으로 만들어 화면 바닥에 떨어뜨려요. 단축키로 놀기를 켜고
          ← → 로 집게를 옮겨 ↓ 로 뽑아요. 들킬 것 같으면 한 번에 숨겨요.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#mac"
            className="rounded-[12px] bg-[#222] px-5 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd66b]"
          >
            맥에서 받기
          </a>
          <a
            href="#windows"
            className="rounded-[12px] bg-white px-5 py-3 text-[15px] font-semibold text-[#222] shadow-[0_0_0_1px_rgba(34,34,34,0.16)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd66b]"
          >
            윈도우에서 받기
          </a>
          <span className="self-center text-[13px] text-[#222]/55">무료 · {LATEST.version}</span>
        </div>
      </header>

      {/* 데모는 본문 폭(3xl)을 벗어나 넓게 깐다 — 바탕화면처럼 보일 자리가 필요하다. */}
      <section className="relative left-1/2 mt-12 w-[min(1080px,calc(100vw-24px))] -translate-x-1/2">
        <Demo />
      </section>

      <section className="mt-24">
        <h2 className="cm-display text-[34px] md:text-[42px]">이렇게 놀아요</h2>
        <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {RULES.map((item) => (
            <div key={item.head}>
              <dt className="cm-display text-[22px]">{item.head}</dt>
              <dd className="mt-1.5 text-[15px] leading-[1.75] text-[#222]/72 break-keep">{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="download" className="mt-24 scroll-mt-24">
        {/* 첫 화면의 「맥에서 받기」「윈도우에서 받기」가 닿는 자리. */}
        <span id="mac" className="block scroll-mt-24" />
        <span id="windows" className="block scroll-mt-24" />
        <h2 className="cm-display text-[34px] md:text-[42px]">받기</h2>
        <div className="mt-6">
          <Download />
        </div>
      </section>

      <section className="mt-24">
        <h2 className="cm-display text-[34px] md:text-[42px]">궁금한 것</h2>
        <div className="mt-6">
          <Faq />
        </div>
      </section>

      <footer className="mt-20 space-y-3 border-t border-[#222]/10 pt-8 text-[13px] leading-relaxed text-[#222]/55 break-keep">
        <p>
          넣은 그림은 내 컴퓨터에만 저장되고 어디에도 보내지 않아요. 남의 캐릭터 그림은 혼자 즐기는 데만 써 주세요.
        </p>
        <p>
          소스는{" "}
          <a
            href="https://github.com/joowon-dev/desktop-clawmachine"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#222] underline underline-offset-4"
          >
            github.com/joowon-dev/desktop-clawmachine
          </a>
          에 있어요. 기계는 HTML로 그리고 껍데기만 맥(Swift)·윈도우(.NET)예요. 배경 지우기에는 u2netp(Apache-2.0)와
          onnxruntime(MIT)을 써요. 이 페이지의 집게와 인형은 앱과 같은 코드로 돌아요.
        </p>
      </footer>
    </div>
  );
}
