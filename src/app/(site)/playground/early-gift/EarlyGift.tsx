"use client";

import { type CSSProperties, useState, useSyncExternalStore } from "react";

import { countdown, type Phase, phaseAt } from "./clock";
import GiftBox, { TAPS_TO_OPEN } from "./GiftBox";

const HINTS = ["눌러서 풀어 보기", "한 번 더!", "마지막으로 한 번 더!"];
const ANNOUNCE: Record<Phase, string> = {
  wait: "선물이 열렸어요. 오늘 2시 퇴근권이에요.",
  go: "2시예요. 퇴근하세요!",
  past: "2026년 크리스마스 이브에 쓴 2시 퇴근권이에요.",
};
const COLORS = ["#ffd866", "#ea5b43", "#7ccf9b", "#8ec5ff", "#fffdf7"];

/** 번호로 정해지는 「무작위」(0~1). 서버와 브라우저가 같은 눈송이를 그려야 해서 Math.random 을 못 쓴다. */
const rnd = (i: number, k: number) => {
  let h = Math.imul(i + 1, 2654435761) ^ Math.imul(k + 1, 40503);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return (((h ^ (h >>> 13)) >>> 0) % 1000) / 1000;
};

const everyTick = (onTick: () => void) => {
  const id = setInterval(onTick, 250);
  return () => clearInterval(id);
};
/** 1초마다 바뀌는 지금 시각(ms). */
const useNow = () => useSyncExternalStore(everyTick, () => Math.floor(Date.now() / 1000) * 1000, () => 0);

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

function Ticket({ phase, now }: { phase: Phase; now: number }) {
  return (
    <section className="gf-ticket">
      <p className="gf-to">우리 팀 모두에게</p>
      {phase === "wait" && (
        <>
          <h1>
            <span>오늘 2시</span> <span>퇴근권</span>
          </h1>
          <p className="gf-label">퇴근까지</p>
          <p className="gf-time" role="timer">{countdown(now)}</p>
        </>
      )}
      {phase === "go" && (
        <>
          <h1 className="gf-go">퇴근하세요!</h1>
          <p className="gf-label">2시예요. 노트북 덮기!</p>
        </>
      )}
      {phase === "past" && (
        <>
          <h1>
            <span>2시</span> <span>퇴근권</span>
          </h1>
          <p className="gf-label">2026년 이브에 썼어요</p>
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
  const [taps, setTaps] = useState(0);
  const now = useNow();
  const phase = phaseAt(now);
  const open = taps >= TAPS_TO_OPEN;

  return (
    <>
      <Snow />
      {/* 화면을 못 보는 사람에게는 열렸을 때·2시가 됐을 때만 읽어 준다(초마다 읽지 않게 시계와 따로 둔다) */}
      <p className="sr-only" role="status">
        {open && ANNOUNCE[phase]}
      </p>
      <div className="gf-ground" aria-hidden="true" />
      <div className={open ? "gf-stage gf-open" : "gf-stage"}>
        {open ? (
          <>
            <Ticket phase={phase} now={now} />
            <GiftBox taps={taps} />
            {/* 열 때 한 번, 열어 둔 채 2시가 되면 또 한 번 터진다 */}
            {phase !== "past" && <Confetti key={phase} />}
          </>
        ) : (
          <>
            <h1 className="gf-title">
              <span>선물이</span> <span>도착했어요</span>
            </h1>
            <button type="button" className="gf-tap" onClick={() => setTaps((n) => n + 1)}>
              {/* key 가 바뀔 때마다 들썩임이 처음부터 다시 돈다 */}
              <span key={taps} className={taps ? "gf-jolt" : "gf-idle"}>
                <GiftBox taps={taps} />
              </span>
              <span className="gf-hint">{HINTS[taps]}</span>
            </button>
          </>
        )}
      </div>
    </>
  );
}
