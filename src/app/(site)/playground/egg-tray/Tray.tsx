"use client";

import { useId } from "react";

import { TRAY } from "./egg";

/**
 * 위에서 내려다본 계란 한판(6×5). 다 찬 판 위에 넘친 계란은 판 밖 식탁에 굴러다닌다.
 *  - age < 30: 판에 floor(age) 알 + 차오르는 한 알
 *  - age ≥ 30: 판은 꽉 차고, 넘친 만큼 판 밖에 낱알(마지막 알은 차오르는 중)
 *  - 두 판 이상: 판 뒤로 판 테두리가 겹쳐 보인다
 */

const COLS = 6;
const ROWS = TRAY / COLS;
const CELL = 100;
const PAD = 22;
const TW = COLS * CELL + PAD * 2; // 644
const TH = ROWS * CELL + PAD * 2; // 544
const OUT_PER_ROW = 7;
const OUT_STEP = TW / OUT_PER_ROW;

/** 판 밖 낱알 자리 — 살짝 흐트러지게(번호로 정해진 흔들림) */
const jitter = (i: number, k: number) => Math.sin(i * 12.9898 + k * 78.233) * 0.5;

type Props = { age: number; picked: number | null; onPick: (n: number) => void };

export default function Tray({ age, picked, onPick }: Props) {
  const id = useId().replace(/:/g, "");
  const trays = Math.floor(age / TRAY);
  const inTray = trays > 0 ? TRAY : Math.floor(age);
  const out = trays > 0 ? age - trays * TRAY : 0; // 판 밖 낱알(소수)
  const outCount = trays > 0 ? Math.floor(out) + 1 : 0; // 마지막은 차오르는 알
  const frac = age - Math.floor(age);
  const base = trays > 0 ? (trays - 1) * TRAY : 0;
  const behind = Math.min(Math.max(trays - 1, 0), 4);
  const off = behind * 12;
  const outRows = Math.ceil(outCount / OUT_PER_ROW);
  const W = TW + off;
  const H = TH + off + (outCount ? 26 + outRows * 92 : 0);

  const egg = (key: string, x: number, y: number, n: number, opts: { rot?: number; part?: number; delay?: number } = {}) => {
    const part = opts.part;
    return (
      <g
        key={key}
        transform={`translate(${x} ${y}) rotate(${opts.rot ?? 0})`}
        className="eg-cell"
        onClick={() => onPick(n)}
        role="button"
        aria-label={`${n}번째 계란`}
      >
        <g className={picked === n ? "eg-picked" : undefined}>
        {part === undefined ? (
          <g className="eg-drop" style={{ animationDelay: `${opts.delay ?? 0}ms` }}>
            <ellipse cx={5} cy={8} rx={34} ry={40} fill="#3b2a18" opacity={0.28} filter={`url(#${id}b)`} />
            <ellipse rx={34} ry={40} fill={`url(#${id}e)`} />
            <ellipse cx={-11} cy={-15} rx={9} ry={13} fill="#fff" opacity={0.38} transform="rotate(-20)" />
          </g>
        ) : (
          <g className="eg-now">
            <ellipse rx={34} ry={40} fill="#fff" opacity={0.35} />
            <g clipPath={`url(#${id}k)`}>
              <ellipse rx={34} ry={40} fill={`url(#${id}e)`} />
            </g>
            <ellipse rx={34} ry={40} fill="none" stroke="#1d1a16" strokeWidth={3} strokeDasharray="7 6" />
          </g>
        )}
        </g>
      </g>
    );
  };

  const cups = [];
  const posts = [];
  const eggs = [];
  for (let i = 0; i < TRAY; i++) {
    const cx = off + PAD + (i % COLS) * CELL + CELL / 2;
    const cy = off + PAD + Math.floor(i / COLS) * CELL + CELL / 2;
    cups.push(<circle key={`c${i}`} cx={cx} cy={cy} r={45} fill={`url(#${id}c)`} />);
    if (i < inTray) eggs.push(egg(`e${i}`, cx, cy, base + i + 1, { delay: i * 35 }));
    else if (i === inTray && trays === 0) eggs.push(egg(`e${i}`, cx, cy, i + 1, { part: frac }));
  }
  // 컵 사이 뾰족한 기둥
  for (let r = 1; r < ROWS; r++)
    for (let c = 1; c < COLS; c++)
      posts.push(<circle key={`p${r}-${c}`} cx={off + PAD + c * CELL} cy={off + PAD + r * CELL} r={13} fill={`url(#${id}p)`} />);

  const outs = [];
  for (let i = 0; i < outCount; i++) {
    // 줄마다 가운데 정렬 — 한 알이면 판 바로 밑 한가운데
    const row = Math.floor(i / OUT_PER_ROW);
    const inRow = Math.min(OUT_PER_ROW, outCount - row * OUT_PER_ROW);
    const x = off + TW / 2 + ((i % OUT_PER_ROW) - (inRow - 1) / 2) * OUT_STEP + jitter(i, 1) * 14;
    const y = TH + off + 26 + Math.floor(i / OUT_PER_ROW) * 92 + 46 + jitter(i, 2) * 10;
    const n = trays * TRAY + i + 1;
    const last = i === outCount - 1;
    outs.push(egg(`o${i}`, x, y, n, last ? { part: frac, rot: 0 } : { rot: 60 + jitter(i, 3) * 80, delay: 1100 + i * 90 }));
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-visible" role="img" aria-label={`계란판 ${trays}판, ${inTray}알`}>
      <defs>
        <radialGradient id={`${id}e`} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stopColor="#f6dcbf" />
          <stop offset="0.5" stopColor="#dfa775" />
          <stop offset="1" stopColor="#b27446" />
        </radialGradient>
        <radialGradient id={`${id}c`} cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor="#8f8573" />
          <stop offset="0.75" stopColor="#b3a993" />
          <stop offset="1" stopColor="#cbc2ad" />
        </radialGradient>
        <radialGradient id={`${id}p`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#ece5d4" />
          <stop offset="1" stopColor="#bfb59f" />
        </radialGradient>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        {/* 펄프 결 */}
        <filter id={`${id}n`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0.22 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <clipPath id={`${id}k`}>
          <rect x={-40} y={40 - 80 * frac} width={80} height={80 * frac + 1} />
        </clipPath>
      </defs>

      {/* 뒤에 깔린 판들 */}
      {Array.from({ length: behind }, (_, k) => {
        const o = (behind - 1 - k) * 12;
        return <rect key={`b${k}`} x={o} y={o} width={TW} height={TH} rx={30} fill="#bdb39d" stroke="#8d846f" strokeWidth={2} />;
      })}

      <g>
        <rect x={off + 6} y={off + 12} width={TW} height={TH} rx={30} fill="#000" opacity={0.18} filter={`url(#${id}b)`} />
        <rect x={off} y={off} width={TW} height={TH} rx={30} fill="#d5ccb8" />
        {cups}
        {posts}
        <rect x={off} y={off} width={TW} height={TH} rx={30} fill="#fff" filter={`url(#${id}n)`} pointerEvents="none" />
        <rect x={off + 1.5} y={off + 1.5} width={TW - 3} height={TH - 3} rx={29} fill="none" stroke="#a39985" strokeWidth={3} />
        {eggs}
      </g>
      {outs}
    </svg>
  );
}
