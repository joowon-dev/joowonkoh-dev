import { coverCrop, treeLayout, type Slot } from "./geometry";

export const CARD_W = 1080;
export const CARD_H = 1350;
export const DEFAULT_CAPTION = "Merry Christmas";
export const CAPTION_FONT = "Gaegu";

type Photo = CanvasImageSource & { width: number; height: number };

const EMPTY_COLORS = ["#c8283c", "#e2b04a", "#2f8f5b", "#e2b04a", "#c8283c", "#3a6fd8"];

/** 눈송이 자리는 매번 같아야 미리보기와 저장한 그림이 같다. */
function snow(ctx: CanvasRenderingContext2D, w: number, h: number) {
  let s = 20261225;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  for (let i = 0; i < 140; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 1.5 + rnd() * 4;
    ctx.globalAlpha = 0.25 + rnd() * 0.55;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function star(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.shadowColor = "rgba(255, 214, 102, 0.9)";
  ctx.shadowBlur = r * 0.8;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fillStyle = "#ffd666";
  ctx.fill();
  ctx.restore();
}

function ornament(ctx: CanvasRenderingContext2D, s: Slot, photo: Photo | null, i: number) {
  // 걸이 고리
  ctx.fillStyle = "#c9a23f";
  ctx.fillRect(s.cx - s.r * 0.14, s.cy - s.r - s.r * 0.12, s.r * 0.28, s.r * 0.16);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  ctx.beginPath();
  ctx.arc(s.cx, s.cy, s.r, 0, Math.PI * 2);
  ctx.fillStyle = EMPTY_COLORS[i % EMPTY_COLORS.length];
  ctx.fill();
  ctx.restore();

  if (photo) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(s.cx, s.cy, s.r, 0, Math.PI * 2);
    ctx.clip();
    const c = coverCrop(photo.width, photo.height);
    ctx.drawImage(photo, c.sx, c.sy, c.size, c.size, s.cx - s.r, s.cy - s.r, s.r * 2, s.r * 2);
    ctx.restore();
  } else {
    // 빈 오너먼트 — 반짝이 하나
    ctx.beginPath();
    ctx.ellipse(s.cx - s.r * 0.4, s.cy - s.r * 0.4, s.r * 0.22, s.r * 0.12, -0.7, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(s.cx, s.cy, s.r, 0, Math.PI * 2);
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#e2b04a";
  ctx.stroke();
}

export function drawCard(ctx: CanvasRenderingContext2D, photo: Photo | null, caption: string) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const L = treeLayout(w, h);

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#0a1630");
  bg.addColorStop(1, "#1b3a5c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  snow(ctx, w, h);

  // 나무 몸통 — 별에서 맨 아래 줄 바깥까지 퍼지는 초록 삼각형
  const last = L.slots[L.slots.length - 1];
  const baseY = last.cy + last.r * 0.85;
  const half = w * 0.47;
  ctx.beginPath();
  ctx.moveTo(L.star.cx, L.star.cy + L.star.r * 0.2);
  ctx.lineTo(L.star.cx + half, baseY);
  ctx.lineTo(L.star.cx - half, baseY);
  ctx.closePath();
  ctx.fillStyle = "#1f6b45";
  ctx.fill();

  // 줄기
  ctx.fillStyle = "#6b4226";
  ctx.fillRect(L.trunk.x, L.trunk.y - 10, L.trunk.w, L.trunk.h + 10);

  L.slots.forEach((s, i) => ornament(ctx, s, photo, i));
  star(ctx, L.star.cx, L.star.cy, L.star.r);

  const text = caption.trim() || DEFAULT_CAPTION;
  ctx.fillStyle = "#fff6e0";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let size = Math.round(84 * (w / CARD_W));
  ctx.font = `700 ${size}px ${CAPTION_FONT}, "Apple SD Gothic Neo", sans-serif`;
  while (ctx.measureText(text).width > w * 0.88 && size > 30) {
    size -= 4;
    ctx.font = `700 ${size}px ${CAPTION_FONT}, "Apple SD Gothic Neo", sans-serif`;
  }
  ctx.fillText(text, L.caption.x, L.caption.y);
}

/** 고른 사진을 긴 변 1600px 로 줄여 둔다. 못 읽는 파일이면 throw. */
export function loadPhoto(file: File): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.naturalWidth * k));
      c.height = Math.max(1, Math.round(img.naturalHeight * k));
      const cx = c.getContext("2d");
      if (!cx) return reject(new Error("no-canvas"));
      cx.drawImage(img, 0, 0, c.width, c.height);
      resolve(c);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("decode"));
    };
    img.src = url;
  });
}
