import { fitFigure, wrapLines } from "./layoutText";
import { FIGURES, TIMING, sceneAt } from "./scene";

/**
 * 장면 그리기. 무대는 세로 9:16, 논리 크기 W×H 로 그리고 canvas 크기는 부르는 쪽이 정한다.
 * 니트 배경·순록·진저브레드는 전부 여기서 새로 그린 것이다.
 */

export const STAGE_W = 540;
export const STAGE_H = 960;
const FIG_H = 0.27 * STAGE_H;

const FONT = `Gaegu, "Apple SD Gothic Neo", sans-serif`;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

// ── 니트 배경 ──────────────────────────────────────────────

export type View = { x0: number; y0: number; w: number; h: number };

let knitCache: { key: string; c: HTMLCanvasElement } | null = null;

/** 화면 전체(무대 좌표 w×h)를 덮는 니트(골지 + 코). */
function knit(w: number, h: number): HTMLCanvasElement {
  // 안전장치: 아무리 커도 4000px 까지만(넘으면 늘여 그린다)
  const W = Math.max(1, Math.min(4000, Math.ceil(w)));
  const H = Math.max(1, Math.min(4000, Math.ceil(h)));
  const key = `${W}x${H}`;
  if (knitCache?.key === key) return knitCache.c;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  g.fillStyle = "#9b1826";
  g.fillRect(0, 0, W, H);

  // 골지: 가는 세로 줄을 번갈아
  for (let x = 0; x < W; x += 12) {
    g.fillStyle = (x / 12) % 2 ? "rgba(0,0,0,0.10)" : "rgba(255,255,255,0.03)";
    g.fillRect(x, 0, 6, H);
  }
  // 코 하나하나: 작은 V 자
  g.strokeStyle = "rgba(0,0,0,0.12)";
  g.lineWidth = 1.5;
  for (let y = 0; y < H; y += 10) {
    for (let x = 0; x < W; x += 12) {
      g.beginPath();
      g.moveTo(x + 1, y);
      g.lineTo(x + 6, y + 6);
      g.lineTo(x + 11, y);
      g.stroke();
    }
  }
  // 그림자 테두리
  const v = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.35)");
  g.fillStyle = v;
  g.fillRect(0, 0, W, H);
  knitCache = { key, c };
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
  // 위치는 화면 비율(0..1) — 화면 크기가 어떻든 고르게 흩어진다
  const sparkles = Array.from({ length: 40 }, () => ({ x: r(), y: r(), r: 5 + r() * 6, p: r() * 6 }));
  const trees = Array.from({ length: 11 }, () => ({ x: 0.04 + r() * 0.92, y: 0.04 + r() * 0.92, s: 22 + r() * 8 }));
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

const easeBack = (p: number) => {
  const c = 1.7;
  return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
};

/**
 * 트리를 대각선으로 감싸며 늘어지는 초록 구슬 줄 + 작은 전구. (x0,y0)→(x1,y1), p 는 0..1(왼쪽부터 그려진 만큼).
 * 사람(사진) 앞을 지나가게 그린다.
 */
function swag(g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, p: number, t: number) {
  if (p <= 0) return;
  const len = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.round(len / 7);
  const sag = len * 0.09;
  const at = (u: number) => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * sag] as const;
  for (let i = 0; i <= n * p; i++) {
    const [x, y] = at(i / n);
    if (i % 6 === 3) {
      const on = Math.sin(t * 3 + i * 1.7) > -0.2;
      const c = ["#ff5a5a", "#ffd24a", "#7fd3ff", "#8dff9e"][(i / 6) % 4 | 0];
      g.save();
      if (on) {
        g.shadowColor = c;
        g.shadowBlur = 10;
      }
      g.fillStyle = on ? c : "rgba(255,255,255,0.35)";
      g.beginPath();
      g.ellipse(x, y + 4, 3.2, 4.6, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    } else {
      g.fillStyle = i % 2 ? "#2f8f4e" : "#1f6b3a";
      g.beginPath();
      g.arc(x, y, 4.2, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "rgba(190,255,200,0.35)";
      g.beginPath();
      g.arc(x - 1.2, y - 1.4, 1.5, 0, Math.PI * 2);
      g.fill();
    }
  }
}

/** 반짝이는 오너먼트 공. k 는 0..1(톡 튀어나오는 정도). */
function bauble(g: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, k: number) {
  if (k <= 0) return;
  const rr = r * easeBack(k);
  g.save();
  g.fillStyle = "#c9a23f";
  g.fillRect(x - rr * 0.3, y - rr - rr * 0.28, rr * 0.6, rr * 0.32);
  const grad = g.createRadialGradient(x - rr * 0.35, y - rr * 0.35, rr * 0.1, x, y, rr);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.25, color);
  grad.addColorStop(1, "rgba(0,0,0,0.55)");
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, rr, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = grad;
  g.globalAlpha = 0.55;
  g.fill();
  g.restore();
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

// ── 한 장면 ────────────────────────────────────────────────

export type StageInput = {
  img: (CanvasImageSource & { width: number; height: number }) | null;
  name: string;
  msg: string;
};

/**
 * g 는 STAGE_W×STAGE_H 좌표로 맞춰 둔 상태여야 한다(부르는 쪽이 scale·translate).
 * view 는 화면 전체가 무대 좌표로 어디부터 어디까지인지 — 배경·눈·반짝이는 화면 끝까지 그린다.
 */
export function drawStage(
  g: CanvasRenderingContext2D,
  t: number,
  { img, name, msg }: StageInput,
  view: View = { x0: 0, y0: 0, w: STAGE_W, h: STAGE_H },
) {
  const s = sceneAt(t);
  g.drawImage(knit(view.w, view.h), view.x0, view.y0, view.w, view.h);

  const vx = (u: number) => view.x0 + u * view.w;
  const vy = (u: number) => view.y0 + u * view.h;
  for (const tr of DECO.trees) tinyTree(g, vx(tr.x), vy(tr.y), tr.s);
  for (const sp of DECO.sparkles) sparkle(g, vx(sp.x), vy(sp.y), sp.r, 0.55 + 0.45 * Math.sin(t * 2 + sp.p));

  // 사람들 — 위 줄부터 그려서 아래 줄이 앞에 온다. 다 쌓인 뒤엔 살랑살랑.
  const settled = t > TIMING.drop[TIMING.drop.length - 1] + 0.6;
  // 옆으로 넓은 그림(둘이 찍은 사진, 팔 벌린 사진)은 폭을 막아 서로 덮거나 무대 밖으로 안 나가게.
  const { w: fw, h: fh } = img ? fitFigure(img.width, img.height, FIG_H, STAGE_W * 0.28) : { w: FIG_H * 0.45, h: FIG_H };
  // 초록 줄 — 트리 모양을 대각선으로 감으며 사람(사진) 앞을 지나간다. 그리기는 사람 다음에.
  const row3 = FIGURES.filter((f) => f.row === 2).map((f) => f.x * STAGE_W);
  const apexY = FIGURES[0].y * STAGE_H - FIG_H * 0.35;
  const baseY = FIGURES[3].y * STAGE_H + FIG_H * 0.38;
  const half = (Math.max(...row3) - Math.min(...row3)) / 2 + fw * 0.45;
  const edge = (f: number, side: -1 | 1) => [STAGE_W / 2 + side * half * f, apexY + (baseY - apexY) * f] as const;

  // 사람 뒤 초록 트리 — 첫 사람이 떨어질 때 같이 나타난다. 사이사이가 비어 보이지 않게.
  const treeA = s.figures[0].alpha;
  if (treeA > 0) {
    g.save();
    g.globalAlpha = treeA;
    g.shadowColor = "rgba(0,0,0,0.35)";
    g.shadowBlur = 18;
    const top = apexY - FIG_H * 0.12;
    const bottom = baseY + FIG_H * 0.08;
    const wide = half + fw * 0.15;
    const tiers = 3;
    for (let k = 0; k < tiers; k++) {
      const y0 = top + ((bottom - top) * k) / tiers * 0.85;
      const y1 = top + ((bottom - top) * (k + 1)) / tiers;
      const w1 = wide * ((k + 1) / tiers) * 1.05;
      g.fillStyle = ["#1f6b3a", "#1a5e33", "#16522c"][k];
      g.beginPath();
      g.moveTo(STAGE_W / 2, y0);
      g.quadraticCurveTo(STAGE_W / 2 + w1 * 0.55, y1 - (y1 - y0) * 0.35, STAGE_W / 2 + w1, y1);
      g.quadraticCurveTo(STAGE_W / 2, y1 + 14, STAGE_W / 2 - w1, y1);
      g.quadraticCurveTo(STAGE_W / 2 - w1 * 0.55, y1 - (y1 - y0) * 0.35, STAGE_W / 2, y0);
      g.fill();
    }
    // 줄기
    g.shadowBlur = 0;
    g.fillStyle = "#6b4226";
    g.fillRect(STAGE_W / 2 - 22, bottom + 4, 44, 34);
    g.restore();
  }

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

  [0.3, 0.58, 0.86].forEach((f, k) => {
    const p = Math.min(1, Math.max(0, s.garland * 3 - k));
    const [lx, ly] = edge(f - 0.06, -1);
    const [rx, ry] = edge(Math.min(1, f + 0.1), 1);
    swag(g, lx, ly, rx, ry, p, t);
  });

  // 오너먼트는 트리 가장자리에 매달려 얼굴·몸을 가리지 않는다
  const BAUBLES: [number, -1 | 1, string][] = [
    [0.46, -1, "#d7262f"],
    [0.48, 1, "#e2b04a"],
    [0.8, -1, "#3a7bd5"],
    [0.84, 1, "#d7262f"],
    [1.0, -1, "#e2b04a"],
    [1.0, 1, "#3a7bd5"],
  ];
  BAUBLES.forEach(([f, side, c], i) => {
    const [x, y] = edge(f, side);
    bauble(g, x + side * 6, y + 10, 11, c, Math.min(1, Math.max(0, s.garland * 1.6 - i * 0.08)));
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
      const y = view.y0 + ((t * f.sp + f.o * view.h) % (view.h + 20)) - 10;
      const x = vx(f.x) + Math.sin(t + f.drift) * 10;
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
