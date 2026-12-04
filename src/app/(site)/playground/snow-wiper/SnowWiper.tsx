"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { placeWipers, WIPE_MS, wiperAngle, type Wiper } from "./wiper";

/** 대시보드 높이(CSS px). 와이퍼 축이 이 밑에 숨는다. */
const DASH_H = 88;

const BRUSHES = [
  { key: "thin", label: "손톱", r: 6 },
  { key: "finger", label: "손가락", r: 13 },
  { key: "palm", label: "손바닥", r: 26 },
] as const;

type Pt = { x: number; y: number };

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  /** 이 높이에 닿으면 유리 위 눈에 내려앉는다 */
  landY: number;
}

/** 0~1 고정 시드 난수 — 배경 불빛이 새로 그릴 때마다 춤추지 않게 */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** 유리 너머 밤거리. 눈을 긁어 낸 자리로만 보인다. */
function paintStreet(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#0d1736");
  sky.addColorStop(0.45, "#27315a");
  sky.addColorStop(0.62, "#3b3f63");
  sky.addColorStop(0.7, "#1b1e2e");
  sky.addColorStop(1, "#0e1018");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const rand = rng(20261204);
  const blob = (x: number, y: number, r: number, color: string, a: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color.replace("A", String(a)));
    g.addColorStop(0.35, color.replace("A", String(a * 0.55)));
    g.addColorStop(1, color.replace("A", "0"));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };

  const horizon = h * 0.62;
  // 멀리 건물 창문
  for (let i = 0; i < 70; i++) {
    const x = rand() * w;
    const y = horizon - rand() * h * 0.3;
    blob(x, y, 4 + rand() * 10, rand() < 0.5 ? "rgba(255,214,140,A)" : "rgba(170,200,255,A)", 0.5);
  }
  // 가로등 — 크고 번진 주황빛
  for (let i = 0; i < 7; i++) {
    const x = (i + 0.3 + rand() * 0.4) * (w / 7);
    const y = horizon - h * (0.18 + rand() * 0.1);
    blob(x, y, 40 + rand() * 50, "rgba(255,170,80,A)", 0.55);
    blob(x, y, 10 + rand() * 6, "rgba(255,236,200,A)", 0.9);
  }
  // 앞차 미등 — 빨간 불 두 개씩
  for (let i = 0; i < 4; i++) {
    const cx = w * (0.15 + rand() * 0.7);
    const cy = horizon + h * (0.04 + rand() * 0.12);
    const gap = 30 + (cy - horizon) * 0.8;
    blob(cx - gap / 2, cy, 26 + gap * 0.3, "rgba(255,40,60,A)", 0.7);
    blob(cx + gap / 2, cy, 26 + gap * 0.3, "rgba(255,40,60,A)", 0.7);
  }
  // 신호등 초록
  blob(w * 0.82, horizon - h * 0.22, 34, "rgba(60,255,170,A)", 0.6);
  // 젖은 길에 비친 불빛
  for (let i = 0; i < 18; i++) {
    const x = rand() * w;
    const y = horizon + h * (0.08 + rand() * 0.25);
    blob(x, y, 30 + rand() * 60, rand() < 0.5 ? "rgba(255,150,70,A)" : "rgba(255,60,80,A)", 0.18);
  }
  // 유리에 서린 김
  ctx.fillStyle = "rgba(200,215,240,0.06)";
  ctx.fillRect(0, 0, w, h);
}

/** 갓 쌓인 평평한 눈. 와이퍼는 이 그림으로 유리를 다시 덮는다. */
function paintSnow(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, "#e9eff8");
  base.addColorStop(0.5, "#f5f8fd");
  base.addColorStop(1, "#fdfeff");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  const rand = rng(7);
  // 울퉁불퉁한 결 — 크고 옅은 그림자 덩어리
  for (let i = 0; i < (w * h) / 9000; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 30 + rand() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const tone = rand() < 0.5 ? "190,205,228" : "255,255,255";
    g.addColorStop(0, `rgba(${tone},${0.12 + rand() * 0.1})`);
    g.addColorStop(1, `rgba(${tone},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // 알갱이
  for (let i = 0; i < (w * h) / 30; i++) {
    const x = rand() * w;
    const y = rand() * h;
    ctx.fillStyle = rand() < 0.55 ? `rgba(160,180,210,${0.08 + rand() * 0.12})` : `rgba(255,255,255,${0.5 + rand() * 0.5})`;
    ctx.fillRect(x, y, 1 + rand() * 1.5, 1 + rand() * 1.5);
  }
  // 반짝이
  for (let i = 0; i < (w * h) / 2500; i++) {
    const x = rand() * w;
    const y = rand() * h;
    ctx.fillStyle = `rgba(255,255,255,${0.7 + rand() * 0.3})`;
    ctx.beginPath();
    ctx.arc(x, y, 0.8 + rand() * 0.9, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** 한 획. 가장자리는 밀려난 눈처럼 살짝 그늘지고 가운데는 유리가 드러난다. */
function carve(ctx: CanvasRenderingContext2D, a: Pt, b: Pt, r: number) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const line = () => {
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };
  ctx.globalCompositeOperation = "source-atop";
  ctx.strokeStyle = "rgba(120,145,185,0.16)";
  ctx.lineWidth = r * 2 + 7;
  line();
  ctx.globalCompositeOperation = "destination-out";
  ctx.strokeStyle = "rgba(0,0,0,0.6)";
  ctx.lineWidth = r * 2 + 2;
  line();
  ctx.strokeStyle = "#000";
  ctx.lineWidth = r * 2 - 2;
  line();
  ctx.restore();
}

function drawWiper(ctx: CanvasRenderingContext2D, wp: Wiper, a: number) {
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const at = (d: number, side = 0): [number, number] => [wp.px + cos * d - sin * side, wp.py + sin * d + cos * side];
  const len = wp.len;

  ctx.save();
  ctx.lineCap = "round";
  // 그림자
  ctx.strokeStyle = "rgba(0,0,20,0.25)";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(...at(0, 6));
  ctx.lineTo(...at(len, 6));
  ctx.stroke();
  // 팔
  ctx.strokeStyle = "#1c1f27";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(...at(0));
  ctx.lineTo(...at(len * 0.55, -6));
  ctx.lineTo(...at(len * 0.98, -6));
  ctx.stroke();
  // 고무 블레이드
  ctx.strokeStyle = "#0b0c10";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(...at(len * 0.12));
  ctx.lineTo(...at(len));
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(...at(len * 0.13, -3));
  ctx.lineTo(...at(len * 0.99, -3));
  ctx.stroke();
  ctx.restore();
}

/** 와이퍼 "슥—" 소리. 걸러 낸 잡음을 왕복마다 한 번씩. */
function playWipe(audio: AudioContext) {
  const dur = WIPE_MS / 1000;
  const len = Math.floor(audio.sampleRate * dur);
  const buf = audio.createBuffer(1, len, audio.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = audio.createBufferSource();
  src.buffer = buf;
  const band = audio.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 1100;
  band.Q.value = 0.9;
  const gain = audio.createGain();
  const t0 = audio.currentTime;
  gain.gain.setValueAtTime(0, t0);
  // 한 번 쓸 때마다 가운데서 제일 크다
  const half = dur / 4;
  for (let i = 0; i < 4; i++) {
    gain.gain.linearRampToValueAtTime(0.16, t0 + half * i + half * 0.5);
    gain.gain.linearRampToValueAtTime(0.01, t0 + half * (i + 1));
  }
  src.connect(band).connect(gain).connect(audio.destination);
  src.start(t0);
  src.stop(t0 + dur);
}

export default function SnowWiper() {
  const streetRef = useRef<HTMLCanvasElement>(null);
  const snowRef = useRef<HTMLCanvasElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);

  const brushRef = useRef<number>(BRUSHES[1].r);
  const lastRef = useRef<Pt | null>(null);
  const wipeStartRef = useRef<number | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  /** 새 눈 그림(와이퍼가 덮는 데 쓴다)과 와이퍼 자리 — 화면 크기가 바뀔 때 다시 만든다 */
  const sceneRef = useRef<{ tex: HTMLCanvasElement; wipers: Wiper[]; w: number; h: number } | null>(null);

  const [brush, setBrush] = useState<string>(BRUSHES[1].key);
  const [drew, setDrew] = useState(false);
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    const street = streetRef.current;
    const snow = snowRef.current;
    const fx = fxRef.current;
    if (!street || !snow || !fx) return;
    const sctx = snow.getContext("2d");
    const fctx = fx.getContext("2d");
    const bctx = street.getContext("2d");
    if (!sctx || !fctx || !bctx) return;

    let dpr = 1;
    let flakes: Flake[] = [];

    const newFlake = (w: number, h: number, top: boolean): Flake => ({
      x: Math.random() * w,
      y: top ? -10 - Math.random() * h * 0.2 : Math.random() * h,
      r: 1 + Math.random() * 3.2,
      vy: 25 + Math.random() * 55,
      sway: 8 + Math.random() * 22,
      phase: Math.random() * Math.PI * 2,
      landY: Math.random() * (h - DASH_H),
    });

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const prev = sceneRef.current;
      if (prev && prev.w === w && prev.h === h) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      // 그려 둔 눈은 지우지 않고 새 크기에 늘려 옮긴다(주소창이 접힐 때 등)
      let old: HTMLCanvasElement | null = null;
      if (prev) {
        old = document.createElement("canvas");
        old.width = snow.width;
        old.height = snow.height;
        old.getContext("2d")?.drawImage(snow, 0, 0);
      }

      for (const c of [street, snow, fx]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      for (const c of [bctx, sctx, fctx]) c.setTransform(dpr, 0, 0, dpr, 0, 0);

      paintStreet(bctx, w, h);

      const tex = document.createElement("canvas");
      tex.width = Math.round(w * dpr);
      tex.height = Math.round(h * dpr);
      const tctx = tex.getContext("2d");
      if (tctx) {
        tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        paintSnow(tctx, w, h);
      }

      sctx.clearRect(0, 0, w, h);
      if (old) sctx.drawImage(old, 0, 0, w, h);
      else sctx.drawImage(tex, 0, 0, w, h);

      sceneRef.current = { tex, wipers: placeWipers(w, h, DASH_H), w, h };
      const count = Math.round(Math.min(160, (w * h) / 9000));
      flakes = Array.from({ length: count }, () => newFlake(w, h, false));
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let lastT = performance.now();
    const prevAngles: (number | null)[] = [null, null];

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const scene = sceneRef.current;
      if (!scene) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const { w, h, tex, wipers } = scene;
      fctx.clearRect(0, 0, w, h);

      // 와이퍼: 지나간 부채꼴만큼 새 눈으로 다시 덮는다
      const start = wipeStartRef.current;
      if (start !== null) {
        const p = (now - start) / WIPE_MS;
        wipers.forEach((wp, i) => {
          const a = wiperAngle(wp, p);
          const prevA = prevAngles[i] ?? wp.a0;
          const lo = Math.min(a, prevA) - 0.03;
          const hi = Math.max(a, prevA) + 0.03;
          sctx.save();
          sctx.beginPath();
          sctx.moveTo(wp.px, wp.py);
          sctx.arc(wp.px, wp.py, wp.len + 4, lo, hi);
          sctx.closePath();
          sctx.clip();
          sctx.drawImage(tex, 0, 0, w, h);
          sctx.restore();
          prevAngles[i] = a;
        });
        wipers.forEach((wp, i) => drawWiper(fctx, wp, prevAngles[i] ?? wp.a0));
        if (p >= 1) {
          wipeStartRef.current = null;
          prevAngles[0] = prevAngles[1] = null;
          setWiping(false);
        }
      }

      // 내리는 눈. 일부는 유리에 내려앉아 긁은 자리를 조금씩 메운다.
      fctx.fillStyle = "rgba(255,255,255,0.9)";
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.phase += dt;
        const x = f.x + Math.sin(f.phase) * f.sway;
        if (f.y >= f.landY && f.r < 2.4 && Math.random() < 0.5) {
          sctx.fillStyle = "rgba(250,252,255,0.85)";
          sctx.beginPath();
          sctx.arc(x, f.y, f.r * 0.8, 0, Math.PI * 2);
          sctx.fill();
          flakes[i] = newFlake(w, h, true);
          continue;
        }
        if (f.y > h) {
          flakes[i] = newFlake(w, h, true);
          continue;
        }
        fctx.globalAlpha = 0.5 + f.r / 8;
        fctx.beginPath();
        fctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        fctx.fill();
      }
      fctx.globalAlpha = 1;

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const pointAt = (e: React.PointerEvent | PointerEvent): Pt => ({ x: e.clientX, y: e.clientY });

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = pointAt(e);
    lastRef.current = p;
    const ctx = snowRef.current?.getContext("2d");
    if (ctx) carve(ctx, p, { x: p.x + 0.1, y: p.y }, brushRef.current);
    if (!drew) setDrew(true);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const last = lastRef.current;
    if (!last) return;
    const ctx = snowRef.current?.getContext("2d");
    if (!ctx) return;
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent];
    let prev = last;
    for (const ev of events.length ? events : [e.nativeEvent]) {
      const p = pointAt(ev);
      carve(ctx, prev, p, brushRef.current);
      prev = p;
    }
    lastRef.current = prev;
  };

  const onUp = () => {
    lastRef.current = null;
  };

  const wipe = () => {
    if (wipeStartRef.current !== null) return;
    wipeStartRef.current = performance.now();
    setWiping(true);
    try {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctor) {
        audioRef.current ??= new Ctor();
        void audioRef.current.resume();
        playWipe(audioRef.current);
      }
    } catch {
      // 소리는 없어도 된다
    }
  };

  const pickBrush = (key: string, r: number) => {
    brushRef.current = r;
    setBrush(key);
  };

  const save = () => {
    const street = streetRef.current;
    const snow = snowRef.current;
    if (!street || !snow) return;
    const out = document.createElement("canvas");
    out.width = street.width;
    out.height = street.height;
    const ctx = out.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(street, 0, 0);
    ctx.drawImage(snow, 0, 0);
    out.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "snow-doodle.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  };

  return (
    <div className="sw-root absolute inset-0 select-none">
      <canvas ref={streetRef} className="absolute inset-0 h-full w-full" />
      <canvas ref={snowRef} className="absolute inset-0 h-full w-full" />
      <canvas
        ref={fxRef}
        className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      />

      {/* 유리 가장자리 그늘 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: "inset 0 0 120px 30px rgba(10,20,45,0.35)" }}
      />

      <header className="pointer-events-none absolute left-0 right-0 top-0 flex items-start justify-between p-4 sm:p-6">
        <div className="sw-font text-[#4d6390] drop-shadow-[0_1px_0_#fff]">
          <h1 className="text-2xl leading-none sm:text-3xl">눈 위에 낙서</h1>
          <p className="mt-1 text-sm opacity-80">쌓인 눈에 그리고, 와이퍼로 싹-</p>
        </div>
        <Link
          href="/playground"
          className="sw-font pointer-events-auto rounded-full bg-white/70 px-3 py-1.5 text-sm text-[#4d6390] shadow-sm backdrop-blur"
        >
          놀이터
        </Link>
      </header>

      {!drew && (
        <p className="sw-font sw-hint pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 whitespace-nowrap text-center text-2xl text-[#7a8fb8] sm:text-3xl">
          손가락으로 눈 위에 그려 보세요
          <span className="mt-1 block text-base opacity-70">☃︎</span>
        </p>
      )}

      {/* 대시보드 */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-2 px-3 sm:px-8"
        style={{
          height: DASH_H,
          background: "linear-gradient(#2a2f3d, #14161d 60%)",
          borderTopLeftRadius: "50% 22px",
          borderTopRightRadius: "50% 22px",
          boxShadow: "0 -6px 18px rgba(0,0,0,0.35)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className="flex gap-1.5">
          {BRUSHES.map((b) => (
            <button
              key={b.key}
              type="button"
              onClick={() => pickBrush(b.key, b.r)}
              aria-pressed={brush === b.key}
              className={`sw-font flex h-11 min-w-11 flex-col items-center justify-center rounded-xl px-2 text-[11px] transition ${
                brush === b.key ? "bg-[#e8f0ff] text-[#2d3d63]" : "bg-white/10 text-white/70"
              }`}
            >
              <span
                className="mb-0.5 block rounded-full bg-current"
                style={{ width: Math.max(4, b.r * 0.7), height: Math.max(4, b.r * 0.7) }}
              />
              {b.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={wipe}
          disabled={wiping}
          className="sw-font sw-wiper-btn -mt-7 flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-4 border-[#14161d] bg-gradient-to-b from-[#ffd76a] to-[#ffae3d] text-[#4a2d00] shadow-[0_6px_0_#b9741b,0_10px_20px_rgba(0,0,0,0.4)] transition active:translate-y-1 active:shadow-[0_2px_0_#b9741b] disabled:opacity-90 sm:h-24 sm:w-24"
        >
          <svg viewBox="0 0 40 24" className={`h-6 w-9 ${wiping ? "sw-swing" : ""}`} aria-hidden>
            <path d="M4 22 A18 18 0 0 1 36 22" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 3" opacity=".5" />
            <line x1="20" y1="22" x2="6" y2="8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
          <span className="text-base leading-none sm:text-lg">와이퍼</span>
        </button>

        <button
          type="button"
          onClick={save}
          className="sw-font h-11 rounded-xl bg-white/10 px-3 text-sm text-white/80"
        >
          저장
        </button>
      </div>
    </div>
  );
}
