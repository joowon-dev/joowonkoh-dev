"use client";

import { type CSSProperties, useState, useSyncExternalStore } from "react";

import { type Phase, phaseAt } from "./clock";
import GiftBox from "./GiftBox";

const ANNOUNCE: Record<Phase, string> = {
  before: "선물이 열렸어요. 12월 28일 월요일 휴가권이에요. 크리스마스부터 4일 연휴예요.",
  today: "오늘은 휴가예요. 푹 쉬세요!",
  past: "2026년 12월 28일에 쓴 휴가권이에요.",
};
/** 크리스마스부터 휴가까지 이어 쉬는 날 */
const DAYS = [
  [25, "금"],
  [26, "토"],
  [27, "일"],
  [28, "월"],
] as const;
const COLORS = ["#ffd866", "#ea5b43", "#7ccf9b", "#8ec5ff", "#fffdf7"];

/** 번호로 정해지는 「무작위」(0~1). 서버와 브라우저가 같은 눈송이를 그려야 해서 Math.random 을 못 쓴다. */
const rnd = (i: number, k: number) => {
  let h = Math.imul(i + 1, 2654435761) ^ Math.imul(k + 1, 40503);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return (((h ^ (h >>> 13)) >>> 0) % 1000) / 1000;
};

const everySecond = (onTick: () => void) => {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
};
const usePhase = () => useSyncExternalStore(everySecond, () => phaseAt(Date.now()), (): Phase => "before");

function Snow() {
  return (
    <div className="gf-snow" aria-hidden="true">
      {Array.from({ length: 44 }, (_, i) => {
        const size = 4 + rnd(i, 1) * 7;
        const fall = 7 + rnd(i, 2) * 9;
        return (
          <i
            key={i}
            style={
              {
                left: `${rnd(i, 3) * 100}%`,
                width: size,
                height: size,
                animationDuration: `${fall}s`,
                animationDelay: `${-rnd(i, 4) * fall}s`,
                // 움직임을 줄인 기기에서는 떨어지지 않고 이 높이(%)에 멈춰 있다
                "--still": rnd(i, 4) * 100,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

function Confetti() {
  return (
    <div className="gf-confetti" aria-hidden="true">
      {Array.from({ length: 70 }, (_, i) => (
        <i
          key={i}
          style={
            {
              background: COLORS[i % COLORS.length],
              "--x": `${(rnd(i, 5) - 0.5) * 110}vw`,
              "--y": `${-20 - rnd(i, 6) * 55}vh`,
              "--r": `${rnd(i, 7) * 1080 - 540}deg`,
              animationDelay: `${rnd(i, 8) * 0.25}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function Ticket({ phase }: { phase: Phase }) {
  return (
    <section className="gf-ticket">
      <p className="gf-to">우리 팀 모두에게</p>
      {phase === "today" ? (
        <h1 className="gf-red">
          <span>오늘은</span> <span>휴가!</span>
        </h1>
      ) : (
        <h1>
          <span>28일</span> <span>휴가권</span>
        </h1>
      )}
      {phase === "before" && (
        <>
          <ul className="gf-days">
            {DAYS.map(([day, name]) => (
              <li key={day}>
                {day}
                <small>{name}</small>
              </li>
            ))}
          </ul>
          <p className="gf-label gf-red">4일 연휴예요!</p>
        </>
      )}
      {phase === "today" && <p className="gf-label">아무것도 하지 말고 푹 쉬세요</p>}
      {phase === "past" && (
        <>
          <p className="gf-label">2026년 연휴에 썼어요</p>
          <span className="gf-stamp">사용 완료</span>
        </>
      )}
      <p className="gf-msg">
        올해도 고생 많았어요.
        <br />
        메리 크리스마스!
      </p>
    </section>
  );
}

export default function EarlyGift() {
  const [open, setOpen] = useState(false);
  const phase = usePhase();

  return (
    <>
      <Snow />
      {/* 화면을 못 보는 사람에게는 열린 선물이 무엇인지 읽어 준다 */}
      <p className="sr-only" role="status">
        {open && ANNOUNCE[phase]}
      </p>
      <div className="gf-ground" aria-hidden="true" />
      <div className={open ? "gf-stage gf-open" : "gf-stage"}>
        {open ? (
          <>
            <Ticket phase={phase} />
            <GiftBox open />
            {phase !== "past" && <Confetti />}
          </>
        ) : (
          <>
            <h1 className="gf-title">
              <span>선물이</span> <span>도착했어요</span>
            </h1>
            <button type="button" className="gf-tap" onClick={() => setOpen(true)}>
              <span className="gf-idle">
                <GiftBox open={false} />
              </span>
              <span className="gf-hint">눌러서 열어 보기</span>
            </button>
          </>
        )}
      </div>
    </>
  );
}
