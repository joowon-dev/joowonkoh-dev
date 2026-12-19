"use client";

import { useId } from "react";

import { TRAY } from "./egg";

/**
 * 하찮은 계란판. 까만 손선(흔들림 필터) + 단색, 점 눈 무표정 계란 30알.
 *  - age < 30: 판에 floor(age) 알 + 점선 안에서 차오르는 한 알
 *  - age ≥ 30: 판은 꽉 차고, 넘친 알은 막대 팔다리로 판 밖에 서서 땀을 흘린다(마지막 알은 차오르는 중)
 *  - 두 판 이상: 판 뒤로 판 테두리가 겹쳐 보인다
 */

const COLS = 6;
const CELL = 54;
const PAD = 16;
const TW = COLS * CELL + PAD * 2;
const TH = (TRAY / COLS) * CELL + PAD * 2;
const OUT_PER_ROW = 6;
const OUT_STEP = 52;
const OUT_ROW = 70;
const BODY = "#F6E7C8";

/** 위가 좁은 계란. 가운데(0,0), 바닥 y=21. */
const EGG = "M0 -21 C12 -21 18 -4 18 6 C18 16 10 21 0 21 C-10 21 -18 16 -18 6 C-18 -4 -12 -21 0 -21 Z";

/**
 * 번호로 정해지는 「무작위」(0~1) — 그릴 때마다 같은 얼굴·기울기.
 * 정수 해시로 만든다: Math.sin 은 서버(Node)와 브라우저의 끝자리가 달라 hydration 이 어긋난다.
 */
const rnd = (i: number, k: number) => {
  let h = Math.imul(i + 1, 2654435761) ^ Math.imul(k + 1, 40503);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return ((h ^ (h >>> 13)) >>> 0) % 1000 / 1000;
};

const Eyes = ({ y = 2 }: { y?: number }) => (
  <>
    <circle cx={-6} cy={y} r={1.9} fill="#222" stroke="none" />
    <circle cx={6} cy={y} r={1.9} fill="#222" stroke="none" />
  </>
);

/** 무표정 넷 — 점 눈 / 점 눈 + 일자 입 / 졸린 눈 / 점 눈 + 아주 작은 웃음 */
function Face({ kind }: { kind: number }) {
  if (kind === 1)
    return (
      <>
        <Eyes />
        <path d="M-2 9 h4" />
      </>
    );
  if (kind === 2) return <path d="M-9 3 h5 M4 3 h5" />;
  if (kind === 3)
    return (
      <>
        <Eyes />
        <path d="M-2 9 q2 2 4 0" />
      </>
    );
  return <Eyes />;
}

type Props = { age: number; picked: number | null; onPick: (n: number) => void };

export default function Tray({ age, picked, onPick }: Props) {
  const id = useId().replace(/:/g, "");
  const trays = Math.floor(age / TRAY);
  const frac = age - Math.floor(age);
  const inTray = trays > 0 ? TRAY : Math.floor(age);
  const outCount = trays > 0 ? Math.floor(age - trays * TRAY) + 1 : 0;
  const base = trays > 0 ? (trays - 1) * TRAY : 0;
  const behind = Math.min(Math.max(trays - 1, 0), 3);
  const off = behind * 9;
  const outRows = Math.ceil(outCount / OUT_PER_ROW);
  const W = TW + off;
  const H = TH + off + (outCount ? 30 + outRows * OUT_ROW : 0);

  const clip = (
    <clipPath id={`${id}k`}>
      <rect x={-20} y={21 - 42 * frac} width={40} height={42 * frac + 0.5} />
    </clipPath>
  );
  const filling = (
    <>
      <path d={EGG} fill="#fff" />
      <path d={EGG} fill={BODY} stroke="none" clipPath={`url(#${id}k)`} />
      <path d={EGG} strokeDasharray="4 4" />
    </>
  );

  const tap = (n: number) => ({
    className: "eg-cell",
    onClick: () => onPick(n),
    role: "button" as const,
    "aria-label": `${n}번째 계란`,
  });

  const traySvg = [];
  // 뒤에 깔린 판
  for (let k = behind; k >= 1; k--) {
    const o = off - k * 9;
    traySvg.push(<rect key={`b${k}`} x={o + 4} y={o + 4} width={TW - 8} height={TH - 8} fill="#E4DCCB" />);
  }
  const ox = off;
  traySvg.push(
    <path
      key="tray"
      d={`M${ox + 6} ${ox + 8} Q${ox + TW / 2} ${ox + 2} ${ox + TW - 6} ${ox + 7} Q${ox + TW - 1} ${ox + TH / 2} ${ox + TW - 5} ${ox + TH - 6} Q${ox + TW / 2} ${ox + TH + 1} ${ox + 7} ${ox + TH - 5} Q${ox + 1} ${ox + TH / 2} ${ox + 6} ${ox + 8} Z`}
      fill="#E4DCCB"
    />,
  );
  for (let i = 0; i < TRAY; i++) {
    const cx = ox + PAD + (i % COLS) * CELL + CELL / 2;
    const cy = ox + PAD + Math.floor(i / COLS) * CELL + CELL / 2;
    traySvg.push(<circle key={`c${i}`} cx={cx} cy={cy} r={21} fill="#D3C8B3" strokeWidth={2.5} />);
  }
  for (let i = 0; i < TRAY; i++) {
    const cx = ox + PAD + (i % COLS) * CELL + CELL / 2;
    const cy = ox + PAD + Math.floor(i / COLS) * CELL + CELL / 2 - 3;
    const n = base + i + 1;
    if (i < inTray) {
      traySvg.push(
        <g key={`e${i}`} transform={`translate(${cx} ${cy}) rotate(${(rnd(i, 1) - 0.5) * 16})`} {...tap(n)}>
          <g className={`eg-drop ${picked === n ? "eg-picked" : ""}`} style={{ animationDelay: `${i * 30}ms` }}>
            <path d={EGG} fill={BODY} />
            <Face kind={Math.floor(rnd(i, 2) * 4)} />
          </g>
        </g>,
      );
    } else if (i === inTray && trays === 0) {
      traySvg.push(
        <g key={`e${i}`} transform={`translate(${cx} ${cy})`} {...tap(n)}>
          <g className={`eg-now ${picked === n ? "eg-picked" : ""}`}>{filling}</g>
        </g>,
      );
    }
  }

  // 판 밖에 서 있는 알들
  const outs = [];
  for (let i = 0; i < outCount; i++) {
    const row = Math.floor(i / OUT_PER_ROW);
    const inRow = Math.min(OUT_PER_ROW, outCount - row * OUT_PER_ROW);
    const x = ox + TW / 2 + ((i % OUT_PER_ROW) - (inRow - 1) / 2) * OUT_STEP;
    const y = TH + off + 30 + row * OUT_ROW + 24;
    const n = trays * TRAY + i + 1;
    const last = i === outCount - 1;
    outs.push(
      <g key={`o${i}`} transform={`translate(${x} ${y}) rotate(${(rnd(i, 5) - 0.5) * 24})`} {...tap(n)}>
        <g className={`eg-out ${picked === n ? "eg-picked" : ""}`} style={{ animationDelay: `${900 + i * 120}ms` }}>
          <path d="M-7 19 L-9 34 l-6 0 M7 19 L9 34 l6 0" />
          <path d="M-16 4 L-27 14 M16 4 L27 14" />
          {last ? filling : <path d={EGG} fill={BODY} />}
          <Eyes y={3} />
          <path d="M-3 10 h6" />
          <path d="M20 -16 c 3 5 0 8 -3 5 c -2 -3 1 -5 3 -5 z" fill="#BFE6FF" strokeWidth={2} />
        </g>
      </g>,
    );
  }

  return (
    <svg
      viewBox={`-6 -6 ${W + 12} ${H + 12}`}
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label={trays > 0 ? `계란판 ${trays}판이 꽉 차고 ${outCount - 1}알이 밖에 나와 있음` : `계란판에 ${inTray}알`}
    >
      <defs>
        <filter id={`${id}p`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="4.5" />
        </filter>
        {clip}
      </defs>
      <g filter={`url(#${id}p)`} fill="none" stroke="#222" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
        {traySvg}
        {outs}
      </g>
    </svg>
  );
}
