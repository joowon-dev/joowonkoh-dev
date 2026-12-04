"use client";

import { useRef, useState } from "react";

import { detentOf, nearestDetent, RING_MAX, RING_MIN, RING_SIZES, RING_STEP, ringIndex, STALK_MAX, STALK_MIN } from "./detents";
import type { Mode } from "./wiper";

/** 그림 좌표(viewBox 360×220). 레버는 오른쪽 핸들 기둥(PX, PY)에서 왼쪽으로 뻗는다. */
const VB_W = 360;
const VB_H = 220;
const PX = 350;
const PY = 140;
/** 레버 끝을 아래로 1px(그림 좌표) 끌 때 기우는 각도 */
const DEG_PER_PX = 0.26;
/** 링 위를 1px 굴릴 때 도는 각도 */
const RING_PER_PX = 1.5;

interface Props {
  mode: Mode;
  ring: number;
  onMode: (m: Mode) => void;
  onMist: () => void;
  onRing: (i: number) => void;
  onTick: () => void;
}

type Drag =
  | { kind: "lever"; y: number; start: number; moved: boolean; last: Mode }
  | { kind: "ring"; y: number; start: number };

/** 진짜 와이퍼 레버. 위아래로 꺾으면 단수, 끝 링을 굴리면 붓 굵기, 톡 치면 한 번 닦기. */
export default function Stalk({ mode, ring, onMode, onMist, onRing, onTick }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<Drag | null>(null);
  const wheelAcc = useRef(0);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [lever, setLever] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [ringDeg, setRingDeg] = useState(ring * RING_STEP);
  const [showSize, setShowSize] = useState(false);

  /** 화면 px → 그림 좌표 비율 */
  const unit = () => {
    const r = svgRef.current?.getBoundingClientRect();
    return r && r.width ? VB_W / r.width : 1;
  };

  const flashSize = () => {
    setShowSize(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowSize(false), 900);
  };

  /* ── 레버 ── */
  const leverDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { kind: "lever", y: e.clientY, start: lever, moved: false, last: mode };
    setDragging(true);
  };

  /* ── 링 ── */
  const ringDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { kind: "ring", y: e.clientY, start: ringDeg };
    flashSize();
  };

  const move = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const dy = (e.clientY - d.y) * unit();
    if (d.kind === "lever") {
      if (Math.abs(dy) > 3) d.moved = true;
      if (!d.moved) return;
      const deg = Math.min(STALK_MAX, Math.max(STALK_MIN, d.start - dy * DEG_PER_PX));
      setLever(deg);
      const det = nearestDetent(deg);
      if (det.mode !== d.last) {
        onTick();
        // MIST 자리에 걸리면 그 자리에서 한 번 닦는다. 단수는 OFF 그대로.
        if (det.mode === "mist") onMist();
        else onMode(det.mode);
        d.last = det.mode;
      }
    } else {
      // 손가락을 아래로 굴리면 앞면의 눈금도 아래로 — 다음 칸이 위에서 내려온다
      const deg = Math.min(RING_MAX, Math.max(RING_MIN, d.start + dy * RING_PER_PX));
      setRingDeg(deg);
      const idx = ringIndex(deg);
      if (idx !== ring) {
        onTick();
        onRing(idx);
      }
      flashSize();
    }
  };

  const up = () => {
    const d = dragRef.current;
    dragRef.current = null;
    setDragging(false);
    if (!d) return;
    if (d.kind === "ring") {
      setRingDeg(ringIndex(ringDeg) * RING_STEP);
      return;
    }
    if (!d.moved) {
      // 톡 치기 = 위로 살짝 들었다 놓기(MIST). 레버는 튕겨서 제자리로.
      onTick();
      onMist();
      setLever(detentOf(mode).deg + 7);
      setTimeout(() => setLever(detentOf(mode).deg), 130);
      return;
    }
    const det = nearestDetent(lever);
    // MIST 는 손을 떼면 스프링으로 OFF 로 돌아온다
    setLever(det.mode === "mist" ? 0 : det.deg);
  };

  const wheel = (e: React.WheelEvent) => {
    wheelAcc.current += e.deltaY;
    if (Math.abs(wheelAcc.current) < 40) return;
    const next = Math.min(RING_SIZES.length - 1, Math.max(0, ring + Math.sign(wheelAcc.current)));
    wheelAcc.current = 0;
    if (next !== ring) {
      onTick();
      onRing(next);
    }
    setRingDeg(next * RING_STEP);
    flashSize();
  };

  // 링 앞면에 보이는 것들: 굴곡(골)과 굵기 점. φ 는 앞면(0)에서 잰 각도.
  const R = 15;
  // 서버와 브라우저가 소수 끝자리를 다르게 내서 하이드레이션이 어긋나지 않게 자른다
  const r2 = (v: number) => Math.round(v * 100) / 100;
  const ridges: { y: number; o: number }[] = [];
  for (let k = 0; k < 24; k++) {
    const phi = ((k * 15 - ringDeg) * Math.PI) / 180;
    const c = Math.cos(phi);
    if (c > 0.08) ridges.push({ y: r2(PY - R * Math.sin(phi)), o: r2(c) });
  }
  const marks = RING_SIZES.map((_, i) => {
    const phi = ((i * RING_STEP - ringDeg) * Math.PI) / 180;
    return { i, y: r2(PY - R * Math.sin(phi)), c: r2(Math.cos(phi)) };
  }).filter((m) => m.c > 0.15);

  const leverStyle: React.CSSProperties = {
    transform: `rotate(${lever}deg)`,
    transformOrigin: `${PX}px ${PY}px`,
    transformBox: "view-box",
    transition: dragging ? "none" : "transform 160ms cubic-bezier(.3,1.7,.5,1)",
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="pointer-events-none absolute bottom-0 right-0 w-[min(540px,74vw)] touch-none select-none"
      aria-label="와이퍼 레버"
    >
      <defs>
        <filter id="sw-soft" x="-10%" y="-50%" width="120%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <linearGradient id="sw-shaft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b616f" />
          <stop offset="0.28" stopColor="#343844" />
          <stop offset="0.7" stopColor="#1a1c23" />
          <stop offset="1" stopColor="#0c0d11" />
        </linearGradient>
        <linearGradient id="sw-ring" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3e4a" />
          <stop offset="0.5" stopColor="#1c1e25" />
          <stop offset="1" stopColor="#08090c" />
        </linearGradient>
        <linearGradient id="sw-shroud" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2c303b" />
          <stop offset="1" stopColor="#14161c" />
        </linearGradient>
      </defs>

      {/* 핸들 기둥 덮개 */}
      <path d={`M300 ${VB_H} V108 Q300 92 318 92 H${VB_W} V${VB_H} Z`} fill="url(#sw-shroud)" />
      <ellipse cx="318" cy={PY} rx="8" ry="22" fill="#0a0b0e" />

      {/* 굵기 미리보기 */}
      <g style={{ opacity: showSize ? 1 : 0, transition: "opacity 200ms" }}>
        <circle cx="96" cy="58" r="34" fill="rgba(20,22,29,0.72)" />
        <circle cx="96" cy="58" r={RING_SIZES[ring]} fill="#f2f6fd" />
      </g>

      <g className="sw-nudge" style={{ transformOrigin: `${PX}px ${PY}px`, transformBox: "view-box" }}>
        <g style={leverStyle}>
          {/* 그림자 */}
          <path
            d={`M318 ${PY - 8} L134 ${PY - 2} L52 ${PY - 2} L52 ${PY + 20} L134 ${PY + 20} L318 ${PY + 26} Z`}
            fill="rgba(0,0,20,0.28)"
            filter="url(#sw-soft)"
          />

          {/* 몸통 + 끝 마개: 잡고 위아래로 꺾는 곳 */}
          <g
            className="pointer-events-auto cursor-ns-resize"
            onPointerDown={leverDown}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
          >
            <rect x="40" y={PY - 30} width="280" height="60" fill="transparent" />
            <rect x="48" y={PY - 13} width="34" height="26" rx="12" fill="url(#sw-shaft)" />
            <path
              d={`M318 ${PY - 17} L134 ${PY - 11} L134 ${PY + 11} L318 ${PY + 17} Z`}
              fill="url(#sw-shaft)"
            />
            <rect x="126" y={PY - 13} width="10" height="26" rx="2" fill="#3c414d" />
            {/* 링 눈금을 읽는 기준 삼각형 */}
            <path d={`M138 ${PY} l7 -4 v8 z`} fill="#ffcf5a" />
            {/* 몸통 위 반사광 */}
            <path d={`M310 ${PY - 13} L140 ${PY - 8}`} stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
          </g>

          {/* 끝 링: 위아래로 굴려서 돌린다 */}
          <g
            className="pointer-events-auto cursor-row-resize"
            onPointerDown={ringDown}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onWheel={wheel}
          >
            <rect x="68" y={PY - 34} width="62" height="68" fill="transparent" />
            <rect x="74" y={PY - R} width="52" height={R * 2} rx="3" fill="url(#sw-ring)" />
            {ridges.map((r, i) => (
              <line
                key={i}
                x1="76"
                x2="124"
                y1={r.y}
                y2={r.y}
                stroke={`rgba(255,255,255,${r2(0.05 + r.o * 0.12)})`}
                strokeWidth={r2(0.6 + r.o)}
              />
            ))}
            {marks.map((m) => (
              <ellipse
                key={m.i}
                cx="113"
                cy={m.y}
                rx={1.6 + m.i * 1.3}
                ry={r2((1.6 + m.i * 1.3) * m.c)}
                fill={`rgba(255,${m.i === ring ? 214 : 255},${m.i === ring ? 110 : 255},${m.c})`}
              />
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}
