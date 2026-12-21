"use client";

import { useEffect, useRef, useState } from "react";

// 앱과 같은 코드. kit/README.md 참고.
import { dollRadius } from "./kit/cutout/mask.js";
import { addDoll, createMachine, drop, nudge, setKeys, snapshot, tick } from "./kit/game/machine.js";
import { createRenderer } from "./kit/renderer/draw.js";
import { loadImage, trimmed } from "./kit/renderer/images.js";

/**
 * 페이지 맨 위 — **바탕화면 하나.** 바닥에 인형이 쌓여 있고, 오른쪽이 꺼내는 곳이다.
 * 눌러서 고른 뒤 ← → 로 집게를 옮기고 ↓(또는 스페이스)로 내린다. 폰은 아래 단추로.
 * 기계·집게·확률·그리기는 전부 앱의 코드(kit/)라 앱에서와 똑같이 잡히고 빠진다. 뽑힌 인형은 잠시 뒤 다시 떨어진다.
 */

/** 가상의 화면 크기. 이만한 바탕화면을 그리고 통째로 줄인다 — 집게와 인형이 앱과 같은 비율로 보인다. */
const W = 960;
const H = 560;
const MENU = 26;
const ROOM = { x: 0, y: MENU, w: W, h: H - MENU };
/** 앱의 machineRoom 과 같은 식. */
const MACHINE_ROOM = { width: ROOM.w, height: ROOM.h, floorY: ROOM.y + ROOM.h, railY: ROOM.y + 10 };
/** 인형 그림의 긴 변(px). 앱의 「작게」(90)와 같다. */
const SIZE = 90;
const DOLLS = [
  { key: "bear", name: "곰" },
  { key: "bunny", name: "토끼" },
  { key: "cat", name: "고양이" },
  { key: "frog", name: "개구리" },
  { key: "penguin", name: "펭귄" },
  { key: "ghost", name: "유령" },
];
/** 같은 인형을 두 개씩 — 기계가 휑하지 않게. */
const COPIES = 2;

type Machine = ReturnType<typeof createMachine>;
type Renderer = ReturnType<typeof createRenderer>;
type Effect = { type: "won"; id: string; t0: number };

const nameOf = (id: string) => DOLLS.find((d) => id.startsWith(d.key))?.name ?? "인형";

export default function Demo() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const kickRef = useRef<() => void>(() => {});
  const machineRef = useRef<Machine | null>(null);
  const keys = useRef({ left: false, right: false });
  const downAt = useRef({ left: 0, right: 0 });
  const [ready, setReady] = useState(false);
  const [focused, setFocused] = useState(false);
  const [wins, setWins] = useState<string[]>([]);

  useEffect(() => {
    if (!canvas.current) return;
    let cancelled = false;
    let running = false;
    let last = 0;
    let effects: Effect[] = [];
    let wonCount = 0;
    const sprites = new Map<string, HTMLCanvasElement>();
    const machine = createMachine({ room: MACHINE_ROOM, seed: Math.floor(Math.random() * 100000) + 1, mode: "real" });
    machineRef.current = machine;
    const renderer: Renderer = createRenderer(canvas.current);
    renderer.resize(W, H);
    // 앱은 화면 크기 그대로 그리지만 여기서는 상자에 맞춰 줄인다.
    canvas.current.style.width = "100%";
    canvas.current.style.height = "auto";

    const frame = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      for (const e of tick(machine, dt) as { type: string; id: string }[]) {
        if (e.type !== "won") continue;
        effects.push({ type: "won", id: e.id, t0: now });
        wonCount += 1;
        setWins((w) => [nameOf(e.id), ...w].slice(0, 8));
        // 기계가 비지 않게 잠시 뒤 다시 떨어뜨린다.
        const sprite = sprites.get(e.id);
        window.setTimeout(() => {
          if (cancelled || !sprite) return;
          addDoll(machine, { id: e.id, r: dollRadius({ w: sprite.width, h: sprite.height }, SIZE) });
          kick();
        }, 1800);
      }
      effects = effects.filter((e) => now - e.t0 < 1500);
      const snap = snapshot(machine);
      renderer.draw(snap, { room: ROOM, sprites, size: SIZE, effects, wins: wonCount, now });
      if (snap.awake || effects.length) requestAnimationFrame(frame);
      else running = false;
    };
    const kick = () => {
      if (running || cancelled) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    };
    kickRef.current = kick;

    (async () => {
      for (const d of DOLLS) {
        const sprite = trimmed(await loadImage(`/playground/desktop-clawmachine/dolls/${d.key}.png`));
        for (let i = 0; i < COPIES; i += 1) {
          const id = `${d.key}-${i}`;
          sprites.set(id, sprite);
          if (cancelled) return;
          addDoll(machine, { id, r: dollRadius({ w: sprite.width, h: sprite.height }, SIZE) });
        }
      }
      setReady(true);
      kick();
    })().catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const press = (key: "left" | "right", down: boolean) => {
    const m = machineRef.current;
    if (!m) return;
    // 앱과 같다 — 톡 친 키(60ms 밑)는 한 걸음도 안 지나니 8px 옮겨 준다.
    if (down) downAt.current[key] = performance.now();
    else if (keys.current[key] && performance.now() - downAt.current[key] < 60) nudge(m, key === "left" ? -1 : 1);
    keys.current[key] = down;
    setKeys(m, keys.current);
    kickRef.current();
  };
  const pressDrop = () => {
    const m = machineRef.current;
    if (!m) return;
    drop(m);
    kickRef.current();
  };

  const onKey = (e: React.KeyboardEvent, down: boolean) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      if (!e.repeat) press(e.key === "ArrowLeft" ? "left" : "right", down);
    } else if (e.key === "ArrowDown" || e.key === " ") {
      e.preventDefault();
      if (down && !e.repeat) pressDrop();
    }
  };

  return (
    <div>
      <div
        ref={box}
        tabIndex={0}
        role="application"
        aria-label="인형뽑기 데모. ← → 로 집게를 옮기고 ↓ 로 내려요."
        onKeyDown={(e) => onKey(e, true)}
        onKeyUp={(e) => onKey(e, false)}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false);
          press("left", false);
          press("right", false);
        }}
        className="cm-desk outline-none focus-visible:ring-4 focus-visible:ring-[#ffd66b]"
      >
        {/* 메뉴 막대 흉내 — 바탕화면이라는 걸 알아보게. */}
        <div className="cm-menubar" style={{ height: `${(MENU / H) * 100}%` }}>
          <span className="font-semibold">●</span>
          <span>Finder</span>
          <span className="opacity-60">파일</span>
          <span className="opacity-60">편집</span>
          <span className="ml-auto opacity-70">🧸</span>
        </div>
        <canvas ref={canvas} className="relative block" />
        {!focused && ready && (
          // 단추가 아니라 덮개다 — 덮개가 포커스를 받으면 곧바로 사라져 포커스가 페이지로 빠진다. 누르는 순간 상자에 준다.
          // 키보드로는 상자 자체가 탭으로 닿는다.
          <div
            aria-hidden
            onPointerDown={(e) => {
              e.preventDefault();
              box.current?.focus();
            }}
            className="cm-start absolute inset-0 flex items-center justify-center"
          >
            <span className="cm-display rounded-[14px] bg-white/90 px-5 py-3 text-[20px] text-[#222] shadow-[0_8px_24px_-10px_rgba(0,0,0,0.4)] md:text-[24px]">
              눌러서 시작 · ← → 옮기기 · ↓ 뽑기
            </span>
          </div>
        )}
      </div>

      {/* 폰·태블릿용 단추. 키보드가 있어도 쓸 수 있다. */}
      <div className="mt-4 flex items-center justify-center gap-3">
        {(["left", "right"] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-label={k === "left" ? "왼쪽으로" : "오른쪽으로"}
            onPointerDown={(e) => {
              // 포커스를 뺏지 않는다 — 뺏으면 상자의 blur 가 방금 누른 키를 뗀 것으로 만든다.
              e.preventDefault();
              e.currentTarget.setPointerCapture(e.pointerId);
              press(k, true);
            }}
            onPointerUp={() => press(k, false)}
            onPointerCancel={() => press(k, false)}
            className="cm-pad select-none"
            style={{ order: k === "left" ? 0 : 2 }}
          >
            {k === "left" ? "◀" : "▶"}
          </button>
        ))}
        <button type="button" aria-label="집게 내리기" onPointerDown={(e) => e.preventDefault()} onClick={pressDrop} className="cm-pad cm-pad-drop" style={{ order: 1 }}>
          ⬇
        </button>
      </div>

      <p className="mt-4 min-h-[1.5em] text-center text-[14px] text-[#222]/60 break-keep">
        {wins.length === 0
          ? "집게는 「진짜 기계처럼」이에요 — 잘 노려도 셋에 하나쯤 잡혀요."
          : `뽑았다! ${wins.join(" · ")}`}
      </p>
    </div>
  );
}
