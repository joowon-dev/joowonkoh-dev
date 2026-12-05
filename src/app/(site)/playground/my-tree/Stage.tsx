"use client";

import { useEffect, useRef } from "react";

import { STAGE_H, STAGE_W, drawStage } from "./paint";
import { TIMING } from "./scene";

type Props = {
  /** 오려 낸 사람 그림 주소(blob: 또는 data:). 없으면 자리표시 실루엣. */
  src: string | null;
  name: string;
  msg: string;
  /** 바뀌면 처음부터 다시 재생 */
  playKey: number;
  /** 위·아래에 글자·버튼이 덮는 높이(px). 트리는 그 사이 가운데에 선다. 배경은 화면 끝까지. */
  insetTop?: number;
  insetBottom?: number;
  /** 그림을 못 읽었을 때 */
  onError?: () => void;
};

/** 부모를 꽉 채우는 캔버스. 부모는 position 이 있어야 한다. */
export default function Stage({ src, name, msg, playKey, insetTop = 0, insetBottom = 0, onError }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef({ name, msg });
  const insetRef = useRef({ top: insetTop, bottom: insetBottom });
  const imgRef = useRef<HTMLImageElement | null>(null);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    textRef.current = { name, msg };
    insetRef.current = { top: insetTop, bottom: insetBottom };
    onErrorRef.current = onError;
    // 캔버스 글자는 DOM 에 같은 글꼴 글자가 없으면 웹 글꼴을 안 받는다. 지금 문구의 글자로 직접 받아 둔다.
    void document.fonts.load(`700 30px Gaegu`, `${name}${msg}메리 크리스마스! from.`).catch(() => {});
  }, [name, msg, insetTop, insetBottom, onError]);

  useEffect(() => {
    // 사진을 바꾸면 새 그림이 올 때까지 옛 사람으로 재생하지 않는다.
    imgRef.current = null;
    if (!src) return;
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
    };
    img.onerror = () => onErrorRef.current?.();
    img.src = src;
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  useEffect(() => {
    const cv = canvasRef.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let cw = 0;
    let ch = 0;
    const fit = () => {
      cw = cv.clientWidth;
      ch = cv.clientHeight;
      cv.width = Math.max(1, Math.round(cw * dpr));
      cv.height = Math.max(1, Math.round(ch * dpr));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(cv);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let start = performance.now();
    let raf = 0;
    let waiting = !imgRef.current && !!src;
    const frame = (now: number) => {
      // 그림이 아직 안 왔으면 시계를 멈춰 두었다가, 오면 처음부터.
      if (waiting && imgRef.current) {
        waiting = false;
        start = now;
      }
      const t = reduce ? TIMING.end : waiting ? 0 : (now - start) / 1000;
      const { top, bottom } = insetRef.current;
      // 막 붙었을 때 크기가 0 이면 그리지 않는다 — 배율이 0 에 가까우면 배경 그림이 수백만 px 로 커져 멈춘다.
      if (cw < 50 || ch < 50) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const avail = Math.max(ch * 0.4, ch - top - bottom);
      const s = Math.min(cw / STAGE_W, avail / STAGE_H);
      const ox = (cw - STAGE_W * s) / 2;
      const oy = top + (avail - STAGE_H * s) / 2;
      // 다음 프레임을 먼저 걸어 둔다 — 한 장면에서 오류가 나도 그리기가 멈추지 않게.
      // (크기 0 캔버스를 drawImage 하다 InvalidStateError 가 나서 사진을 골라도 화면이 안 바뀐 적이 있다.)
      raf = requestAnimationFrame(frame);
      g.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
      try {
        drawStage(g, t, { img: imgRef.current, ...textRef.current }, { x0: -ox / s, y0: -oy / s, w: cw / s, h: ch / s });
      } catch {
        /* 다음 프레임에 다시 */
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [playKey, src]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 block h-full w-full"
      role="img"
      aria-label={`사람 여섯 명이 크리스마스 트리 모양으로 쌓이는 장면${msg ? ` — ${msg}` : ""}`}
    />
  );
}
