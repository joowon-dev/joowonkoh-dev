"use client";

import { useEffect, useRef, type CSSProperties } from "react";

import { TIMING } from "./scene";
import { STAGE_H, STAGE_W, drawStage } from "./paint";

type Props = {
  /** 오려 낸 사람 그림 주소(blob: 또는 data:). 없으면 자리표시 실루엣. */
  src: string | null;
  name: string;
  msg: string;
  /** 바뀌면 처음부터 다시 재생 */
  playKey: number;
  className?: string;
  style?: CSSProperties;
  /** 그림을 못 읽었을 때 */
  onError?: () => void;
};

export default function Stage({ src, name, msg, playKey, className, style, onError }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef({ name, msg });
  const imgRef = useRef<HTMLImageElement | null>(null);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    textRef.current = { name, msg };
    onErrorRef.current = onError;
    // 캔버스 글자는 DOM 에 같은 글꼴 글자가 없으면 웹 글꼴을 안 받는다. 지금 문구의 글자로 직접 받아 둔다.
    void document.fonts.load(`700 30px Gaegu`, `${name}${msg}메리 크리스마스! from.`).catch(() => {});
  }, [name, msg, onError]);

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
    cv.width = STAGE_W * dpr;
    cv.height = STAGE_H * dpr;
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
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawStage(g, t, { img: imgRef.current, ...textRef.current });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    // 웹 글꼴(Gaegu)이 늦게 와도 다음 프레임부터 반영된다.
    return () => cancelAnimationFrame(raf);
  }, [playKey, src]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}`, ...style }}
      role="img"
      aria-label={`사람 여섯 명이 크리스마스 트리 모양으로 쌓이는 장면${msg ? ` — ${msg}` : ""}`}
    />
  );
}
