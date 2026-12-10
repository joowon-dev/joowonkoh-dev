"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import Baker from "./Baker";
import { pairLine } from "./pair";
import { QUESTIONS } from "./questions";
import { findResult, type Result } from "./results";
import { resultFor } from "./score";
import { shareOrCopy } from "./share";

const SITE = "https://joowonkoh.com/playground/sunchae";

/** 공유 주소 — 결과 칸마다 미리 만든 정적 페이지라 미리보기 그림도 칸마다 다르다. */
export const shareUrl = (r: Result) => `${SITE}/r/${r.key}`;

function Big({ r, small = false }: { r: Result; small?: boolean }) {
  return (
    <p className={`sc-display leading-none ${small ? "text-[44px]" : "text-[88px]"}`}>
      {r.label}
      <span className={small ? "text-[20px]" : "text-[34px]"}> 순채</span>
    </p>
  );
}

function ResultCard({ r, heading }: { r: Result; heading: string }) {
  return (
    <div className="sc-card sc-pop px-5 pt-6 pb-6 text-center">
      <p className="text-[15px] opacity-70">{heading}</p>
      <Big r={r} />
      {r.origin && <span className="sc-badge sc-display mt-2">원조</span>}
      <p className="sc-display mt-3 text-[24px] break-keep">「{r.title}」</p>
      <div className="mt-2 flex justify-center">
        <Baker mood={r.mood} size={150} />
      </div>
      <ul className="mt-2 space-y-1.5 text-[15.5px] leading-relaxed break-keep">
        {r.lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <p className="mt-4 text-[14px] opacity-70">
        잘 맞는 알바 짝꿍 · <b>{findResult(r.buddy)?.label}순채</b>
      </p>
    </div>
  );
}

/** 친구 결과 링크로 들어온 첫 화면(`/r/[n]`). */
export function FriendResult({ friend }: { friend: Result }) {
  return (
    <div className="space-y-5">
      <ResultCard r={friend} heading="이 사람은 알바력" />
      <Link href={`/playground/sunchae?from=${friend.key}`} className="sc-primary sc-display block text-center">
        나도 해보기 →
      </Link>
    </div>
  );
}

export default function Quiz() {
  const friend = findResult(useSearchParams().get("from"));
  const [answers, setAnswers] = useState<number[] | null>(null); // null = 시작 전
  const [copied, setCopied] = useState(false);

  const step = answers?.length ?? 0;
  const done = answers !== null && step === QUESTIONS.length;

  if (answers === null) {
    return (
      <div className="sc-in space-y-5 text-center">
        <div className="flex justify-center">
          <Baker mood="proud" size={170} />
        </div>
        {friend ? (
          <p className="sc-display text-[22px] break-keep">
            친구는 <b className="text-[#e8572f]">{friend.label}순채</b>였어요. 넌 몇 순채?
          </p>
        ) : (
          <p className="text-[15.5px] leading-relaxed break-keep opacity-80">
            토스트 가게에서 일을 너무 잘해서 영상으로 유명해진 이순채 님.
            <br />
            그 이름의 「이」를 숫자 <b>2</b>로 읽으면… <b>2순채</b>!
            <br />
            숫자가 클수록 알바 장인이에요. 나는 몇 순채일까?
          </p>
        )}
        <button type="button" className="sc-primary sc-display w-full" onClick={() => setAnswers([])}>
          테스트 시작
        </button>
        <p className="text-[13px] opacity-55">질문 {QUESTIONS.length}개 · 1분이면 끝나요</p>
      </div>
    );
  }

  if (done) {
    const me = resultFor(answers);
    const share = async () => {
      const url = shareUrl(me);
      const text = `나는 ${me.label}순채! 「${me.title}」 너는 몇 순채?`;
      const how = await shareOrCopy(
        { title: "나는 몇 순채?", text, url },
        {
          share: navigator.share ? (d) => navigator.share(d) : undefined,
          writeText: (s) => navigator.clipboard.writeText(s),
        },
      );
      if (how === "copied") {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } else if (how === "manual") {
        window.prompt("이 링크를 복사해 주세요", url);
      }
    };
    return (
      <div className="space-y-5">
        {friend && (
          <div className="sc-card sc-in px-5 py-5 text-center">
            <div className="flex items-end justify-center gap-6">
              <div>
                <p className="text-[13px] opacity-60">친구</p>
                <Big r={friend} small />
              </div>
              <p className="sc-display pb-2 text-[22px] opacity-50">vs</p>
              <div>
                <p className="text-[13px] opacity-60">나</p>
                <Big r={me} small />
              </div>
            </div>
            <p className="mt-3 text-[15.5px] break-keep">{pairLine(friend, me)}</p>
          </div>
        )}
        <ResultCard r={me} heading="나의 알바력은" />
        <button type="button" className="sc-primary sc-display w-full" onClick={share}>
          {copied ? "링크 복사했어요!" : "결과 공유하기"}
        </button>
        <button
          type="button"
          className="sc-ghost sc-display w-full"
          onClick={() => {
            setAnswers(null);
            window.scrollTo({ top: 0 });
          }}
        >
          다시 하기
        </button>
      </div>
    );
  }

  const q = QUESTIONS[step];
  return (
    <div key={step} className="sc-in space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-[#2a1e12] bg-white">
          <div className="h-full bg-[#f2c46d] transition-[width]" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
        </div>
        <span className="sc-display text-[15px]">
          {step + 1}/{QUESTIONS.length}
        </span>
      </div>
      <p className="sc-display pt-2 text-[24px] leading-snug break-keep">{q.text}</p>
      <div className="space-y-2.5">
        {q.choices.map((c, i) => (
          <button key={c.text} type="button" className="sc-btn" onClick={() => setAnswers([...answers, i])}>
            {c.text}
          </button>
        ))}
      </div>
      {step > 0 && (
        <button type="button" className="text-[14px] underline opacity-60" onClick={() => setAnswers(answers.slice(0, -1))}>
          ← 이전 질문
        </button>
      )}
    </div>
  );
}
