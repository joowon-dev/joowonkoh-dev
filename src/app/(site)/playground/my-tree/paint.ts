import { fitFigure, wrapLines } from "./layoutText";
import { FIGURES, TIMING, sceneAt } from "./scene";

/**
 * 장면 그리기. 무대는 세로 9:16, 논리 크기 W×H 로 그리고 canvas 크기는 부르는 쪽이 정한다.
 * 니트 배경·순록·진저브레드는 전부 여기서 새로 그린 것이다.
 */

export const STAGE_W = 540;
export const STAGE_H = 960;
const FIG_H = 0.25 * STAGE_H;

const FONT = `Gaegu, "Apple SD Gothic Neo", sans-serif`;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

// ── 니트 배경 ──────────────────────────────────────────────

let knitCache: HTMLCanvasElement | null = null;

function knit(): HTMLCanvasElement {
  if (knitCache) return knitCache;
  const c = document.createElement("canvas");
  c.width = STAGE_W;
  c.height = STAGE_H;
  const g = c.getContext("2d")!;
  g.fillStyle = "#9b1826";
  g.fillRect(0, 0, STAGE_W, STAGE_H);

  // 골지: 가는 세로 줄을 번갈아
  for (let x = 0; x < STAGE_W; x += 12) {
    g.fillStyle = (x / 12) % 2 ? "rgba(0,0,0,0.10)" : "rgba(255,255,255,0.03)";
    g.fillRect(x, 0, 6, STAGE_H);
  }
  // 코 하나하나: 작은 V 자
  g.strokeStyle = "rgba(0,0,0,0.12)";
  g.lineWidth = 1.5;
  for (let y = 0; y < STAGE_H; y += 10) {
    for (let x = 0; x < STAGE_W; x += 12) {
      g.beginPath();
      g.moveTo(x + 1, y);
      g.lineTo(x + 6, y + 6);
      g.lineTo(x + 11, y);
      g.stroke();
    }
  }
  // 꽈배기 두 줄(양옆)
  for (const cx of [62, STAGE_W - 62]) {
    for (const phase of [0, Math.PI]) {
      g.beginPath();
      for (let y = -20; y <= STAGE_H + 20; y += 4) {
        const x = cx + Math.sin(y / 38 + phase) * 26;
        if (y === -20) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.lineWidth = 16;
      g.strokeStyle = "rgba(0,0,0,0.22)";
      g.stroke();
      g.lineWidth = 10;
      g.strokeStyle = "rgba(255,120,120,0.16)";
      g.stroke();
    }
  }
  // 그림자 테두리
  const v = g.createRadialGradient(STAGE_W / 2, STAGE_H / 2, STAGE_H * 0.3, STAGE_W / 2, STAGE_H / 2, STAGE_H * 0.75);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.35)");
  g.fillStyle = v;
  g.fillRect(0, 0, STAGE_W, STAGE_H);
  knitCache = c;
  return c;
}

function sparkle(g: CanvasRenderingContext2D, x: number, y: number, r: number, a: number) {
  g.save();
  g.globalAlpha = a;
  g.fillStyle = "#f3d38a";
  g.beginPath();
  g.moveTo(x, y - r);
  g.quadraticCurveTo(x, y, x + r, y);
  g.quadraticCurveTo(x, y, x, y + r);
  g.quadraticCurveTo(x, y, x - r, y);
  g.quadraticCurveTo(x, y, x, y - r);
  g.fill();
  g.restore();
}

function tinyTree(g: CanvasRenderingContext2D, x: number, y: number, s: number) {
  g.fillStyle = "#1f5a3a";
  for (let i = 0; i < 3; i++) {
    const w = s * (0.5 + i * 0.25);
    const top = y - s + i * s * 0.35;
    g.beginPath();
    g.moveTo(x, top);
    g.lineTo(x + w / 2, top + s * 0.5);
    g.lineTo(x - w / 2, top + s * 0.5);
    g.fill();
  }
  g.fillStyle = "#6b4226";
  g.fillRect(x - s * 0.08, y + s * 0.2, s * 0.16, s * 0.2);
  g.fillStyle = "#f3d38a";
  g.fillRect(x - 2, y - s - 3, 4, 4);
}

const DECO = (() => {
  const r = rng(1225);
  const sparkles = Array.from({ length: 34 }, () => ({ x: r() * STAGE_W, y: r() * STAGE_H, r: 5 + r() * 6, p: r() * 6 }));
  const trees = Array.from({ length: 9 }, () => ({ x: 30 + r() * (STAGE_W - 60), y: 40 + r() * (STAGE_H - 80), s: 22 + r() * 8 }));
  const snow = Array.from({ length: 70 }, () => ({ x: r(), sp: 30 + r() * 50, r: 2 + r() * 5, drift: r() * 6, o: r() }));
  return { sparkles, trees, snow };
})();

// ── 도트 스티커 ────────────────────────────────────────────

const PALETTE: Record<string, string> = {
  b: "#6b3f22", // 갈색
  d: "#3b2414", // 진한 갈색
  t: "#c99a6a", // 연갈색
  r: "#e0262f", // 빨강
  w: "#ffffff",
  k: "#1a1a1a",
  g: "#c9783a", // 진저브레드
  p: "#ff8fb1",
  e: "#2f8f5b",
};

const REINDEER = [
  "..d......d..",
  ".d.d....d.d.",
  "..dd....dd..",
  "...dbbbbd...",
  "..bbbbbbbb..",
  ".tbkbbbbkbt.",
  "..bbbbbbbb..",
  "..bbttttbb..",
  "...ttrrtt...",
  "...ttrrtt...",
  "....tttt....",
];

const GINGER = [
  "....ggg....",
  "...ggggg...",
  "...gkgkg...",
  "...ggggg...",
  "...gwwwg...",
  ".ggggegggg.",
  "gg.gggggg.gg",
  "...ggrggg..",
  "...gggggg..",
  "...ggrggg..",
  "..ggg.ggg..",
  "..gg...gg..",
];

function pixels(g: CanvasRenderingContext2D, art: string[], x: number, y: number, px: number) {
  art.forEach((row, j) => {
    [...row].forEach((ch, i) => {
      const c = PALETTE[ch];
      if (!c) return;
      g.fillStyle = c;
      g.fillRect(Math.round(x + i * px), Math.round(y + j * px), Math.ceil(px), Math.ceil(px));
    });
  });
}

// ── 장식 ──────────────────────────────────────────────────

function star(g: CanvasRenderingContext2D, cx: number, cy: number, r: number, glow: number) {
  g.save();
  g.shadowColor = "rgba(255, 220, 120, 0.95)";
  g.shadowBlur = 18 + glow * 14;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  g.closePath();
  g.fillStyle = "#ffd24a";
  g.fill();
  g.lineWidth = 2;
  g.strokeStyle = "#c08a12";
  g.stroke();
  g.restore();
}

/** 한 줄을 가로지르는 늘어진 가랜드. p 는 0..1(왼쪽부터 그려진 만큼). */
function garland(g: CanvasRenderingContext2D, x0: number, x1: number, y: number, p: number, t: number, seed: number) {
  if (p <= 0) return;
  const sag = 16;
  const steps = Math.ceil(((x1 - x0) / 9) * p);
  const r = rng(seed);
  for (let i = 0; i <= steps; i++) {
    const u = i / ((x1 - x0) / 9);
    const x = x0 + (x1 - x0) * u;
    const yy = y + Math.sin(u * Math.PI) * sag;
    const a = r() * Math.PI * 2;
    g.fillStyle = i % 2 ? "#2b7a46" : "#1f6038";
    g.beginPath();
    g.ellipse(x, yy, 9, 5, a, 0, Math.PI * 2);
    g.fill();
    if (i % 4 === 0) {
      g.fillStyle = "#d7262f";
      g.beginPath();
      g.arc(x + 3, yy + 2, 3.2, 0, Math.PI * 2);
      g.fill();
    }
    if (i % 5 === 2) {
      const on = Math.sin(t * 4 + i) > 0;
      g.fillStyle = on ? "#fff3b0" : "#c9a640";
      g.fillRect(x - 2.5, yy - 2.5, 5, 5);
    }
  }
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

const easeBack = (p: number) => {
  const c = 1.7;
  return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
};

// ── 한 장면 ────────────────────────────────────────────────

export type StageInput = {
  img: (CanvasImageSource & { width: number; height: number }) | null;
  name: string;
  msg: string;
};

/** g 는 STAGE_W×STAGE_H 좌표로 맞춰 둔 상태여야 한다(부르는 쪽이 scale). */
export function drawStage(g: CanvasRenderingContext2D, t: number, { img, name, msg }: StageInput) {
  const s = sceneAt(t);
  g.drawImage(knit(), 0, 0);

  for (const tr of DECO.trees) tinyTree(g, tr.x, tr.y, tr.s);
  for (const sp of DECO.sparkles) sparkle(g, sp.x, sp.y, sp.r, 0.55 + 0.45 * Math.sin(t * 2 + sp.p));

  // 사람들 — 위 줄부터 그려서 아래 줄이 앞에 온다. 다 쌓인 뒤엔 살랑살랑.
  const settled = t > TIMING.drop[TIMING.drop.length - 1] + 0.6;
  // 옆으로 넓은 그림(둘이 찍은 사진, 팔 벌린 사진)은 폭을 막아 서로 덮거나 무대 밖으로 안 나가게.
  const { w: fw, h: fh } = img ? fitFigure(img.width, img.height, FIG_H, STAGE_W * 0.3) : { w: FIG_H * 0.45, h: FIG_H };
  s.figures.forEach((f, i) => {
    if (f.alpha <= 0) return;
    const cx = f.x * STAGE_W;
    const cy = f.y * STAGE_H;
    g.save();
    g.globalAlpha = f.alpha;
    g.translate(cx, cy + FIG_H / 2);
    if (settled) g.rotate(Math.sin(t * 2.2 + i * 0.9) * 0.035);
    g.scale(1 + (1 - f.scale) * 0.6, f.scale);
    if (img) {
      g.shadowColor = "rgba(0,0,0,0.35)";
      g.shadowBlur = 10;
      g.shadowOffsetY = 4;
      g.drawImage(img, -fw / 2, -fh, fw, fh);
    } else {
      // 사진 고르기 전 자리표시 — 사람 실루엣
      g.fillStyle = "rgba(255,255,255,0.25)";
      g.beginPath();
      g.arc(0, -FIG_H * 0.82, FIG_H * 0.09, 0, Math.PI * 2);
      g.fill();
      roundRect(g, -fw * 0.32, -FIG_H * 0.7, fw * 0.64, FIG_H * 0.7, 12);
      g.fill();
    }
    g.restore();
  });

  // 가랜드 — 줄마다 차례로 감긴다
  const rows = [0, 1, 2];
  rows.forEach((row) => {
    const p = Math.min(1, Math.max(0, s.garland * 3 - row));
    const xs = FIGURES.filter((f) => f.row === row).map((f) => f.x * STAGE_W);
    const y = FIGURES.find((f) => f.row === row)!.y * STAGE_H + FIG_H * 0.02;
    garland(g, Math.min(...xs) - fw * 0.55, Math.max(...xs) + fw * 0.55, y, p, t, 31 + row);
  });

  // 별
  if (s.star > 0) {
    const top = FIGURES[0].y * STAGE_H - FIG_H / 2;
    const k = easeBack(s.star);
    star(g, STAGE_W / 2, top - 30, 30 * k, 0.5 + 0.5 * Math.sin(t * 3));
  }

  // 눈
  if (s.snow > 0) {
    g.fillStyle = "#fff";
    for (const f of DECO.snow) {
      const y = ((t * f.sp + f.o * STAGE_H) % (STAGE_H + 20)) - 10;
      const x = f.x * STAGE_W + Math.sin(t + f.drift) * 10;
      g.globalAlpha = s.snow * (0.45 + f.o * 0.5);
      g.beginPath();
      g.arc(x, y, f.r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
  }

  // 스티커
  if (s.stickers > 0) {
    const k = easeBack(s.stickers);
    const bob = Math.sin(t * 3) * 3;
    g.save();
    g.translate(80, 700 + bob);
    g.scale(k, k);
    pixels(g, REINDEER, -42, -40, 7);
    g.restore();
    g.save();
    g.translate(STAGE_W - 80, 700 - bob);
    g.scale(k, k);
    pixels(g, GINGER, -42, -46, 7);
    g.restore();
  }

  // 메시지 카드
  if (s.message > 0) {
    const text = msg.trim() || "메리 크리스마스!";
    const from = name.trim();
    g.save();
    g.globalAlpha = s.message;
    // 길면 글자를 줄여 네 줄 안에, 그래도 넘치면 다섯째 줄을 「…」로.
    let size = 30;
    let lines: string[] = [];
    for (size of [30, 26, 22]) {
      g.font = `700 ${size}px ${FONT}`;
      lines = wrapLines(text, (x) => g.measureText(x).width, STAGE_W - 120, 99);
      if (lines.length <= 4) break;
    }
    if (lines.length > 4) lines = wrapLines(text, (x) => g.measureText(x).width, STAGE_W - 120, 5);
    const lh = size * 1.2;
    const h = 40 + lines.length * lh + (from ? 34 : 0);
    const y = STAGE_H - h - 26 + (1 - s.message) * 30;
    g.shadowColor = "rgba(0,0,0,0.35)";
    g.shadowBlur = 16;
    roundRect(g, 36, y, STAGE_W - 72, h, 20);
    g.fillStyle = "#fffaf0";
    g.fill();
    g.shadowBlur = 0;
    g.lineWidth = 4;
    g.setLineDash([10, 8]);
    g.strokeStyle = "#d7262f";
    roundRect(g, 46, y + 10, STAGE_W - 92, h - 20, 14);
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = "#3a1d12";
    g.textAlign = "center";
    g.textBaseline = "middle";
    lines.forEach((l, i) => g.fillText(l, STAGE_W / 2, y + 20 + lh / 2 + i * lh));
    if (from) {
      g.font = `700 22px ${FONT}`;
      g.fillStyle = "#b3202a";
      g.fillText(`from. ${from}`, STAGE_W / 2, y + 20 + lines.length * lh + 16);
    }
    g.restore();
  }
}
