"use client";

import { useId } from "react";

import { TRAY } from "./egg";

const COLS = 6;
const CELL = 92;
const PAD = 24;
const W = COLS * CELL + PAD * 2;
const H = (TRAY / COLS) * CELL + PAD * 2;

/** 가운데(0,0) 기준 계란 하나. 위가 좁다. */
const EGG = "M0 -38 C22 -38 33 -6 33 12 C33 30 18 40 0 40 C-18 40 -33 30 -33 12 C-33 -6 -22 -38 0 -38 Z";

type Props = {
  /** 이 판에서 다 찬 계란 수(0~30) */
  full: number;
  /** 지금 차오르는 계란이 얼마나 찼나(0~1). full 이 30 이면 안 쓴다. */
  frac: number;
  /** 몇 번째 판(0부터) — 계란 번호를 매길 때 쓴다 */
  index: number;
  picked: number | null;
  onPick: (n: number) => void;
};

/** 6×5 계란판. 찬 계란·차오르는 계란·빈 칸. 계란을 누르면 그 해의 말을 띄운다. */
export default function Tray({ full, frac, index, picked, onPick }: Props) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="eg-tray block h-auto w-full" role="img" aria-label={`계란 ${TRAY}칸 중 ${full}칸 찼음`}>
      <defs>
        <radialGradient id={`${id}s`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset="0.6" stopColor="#f8ead2" />
          <stop offset="1" stopColor="#e6cfa8" />
        </radialGradient>
        <radialGradient id={`${id}c`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#b59a78" />
          <stop offset="1" stopColor="#d8c2a2" />
        </radialGradient>
        <clipPath id={`${id}k`}>
          <rect x={-40} y={40 - 80 * frac} width={80} height={80 * frac + 1} />
        </clipPath>
      </defs>
      <rect x={4} y={4} width={W - 8} height={H - 8} rx={28} fill="#e3d0b3" stroke="#2a1e12" strokeWidth={5} />
      {Array.from({ length: TRAY }, (_, i) => {
        const cx = PAD + (i % COLS) * CELL + CELL / 2;
        const cy = PAD + Math.floor(i / COLS) * CELL + CELL / 2;
        const n = index * TRAY + i + 1;
        const isFull = i < full;
        const isNow = i === full && full < TRAY;
        const can = isFull || isNow;
        return (
          <g
            key={i}
            transform={`translate(${cx} ${cy})`}
            className={can ? "eg-cell cursor-pointer" : "eg-cell"}
            onClick={can ? () => onPick(n) : undefined}
            role={can ? "button" : undefined}
            aria-label={can ? `${n}번째 계란` : undefined}
          >
            <circle r={40} fill={`url(#${id}c)`} stroke="#2a1e12" strokeOpacity={0.25} strokeWidth={2} />
            {isFull && (
              <g className={picked === n ? "eg-egg eg-picked" : "eg-egg"} style={{ animationDelay: `${i * 25}ms` }}>
                <path d={EGG} fill={`url(#${id}s)`} stroke="#2a1e12" strokeWidth={3.5} />
                <ellipse cx={-11} cy={-14} rx={6} ry={10} fill="#fff" opacity={0.75} transform="rotate(20)" />
              </g>
            )}
            {isNow && (
              <g className="eg-now">
                <path d={EGG} fill="#fff" fillOpacity={0.35} stroke="#2a1e12" strokeWidth={3} strokeDasharray="7 6" />
                <path d={EGG} fill="#ffc83d" clipPath={`url(#${id}k)`} />
                <path d={EGG} fill="none" stroke="#2a1e12" strokeWidth={3} strokeDasharray="7 6" />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
