/**
 * 인물 마스크(0..1)에서 사람이 있는 사각형. 가로·세로 2% 여백을 두르되 그림 밖으로는 안 나간다.
 * 사람 픽셀이 전체의 1% 미만이면 사람이 없는 사진으로 보고 null.
 */
export function maskBounds(
  mask: Float32Array,
  w: number,
  h: number,
  thr = 0.5,
): { x: number; y: number; w: number; h: number } | null {
  let x0 = w;
  let y0 = h;
  let x1 = -1;
  let y1 = -1;
  let count = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (mask[y * w + x] < thr) continue;
      count++;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  if (count < w * h * 0.01) return null;
  const px = Math.round(w * 0.02);
  const py = Math.round(h * 0.02);
  const left = Math.max(0, x0 - px);
  const top = Math.max(0, y0 - py);
  const right = Math.min(w, x1 + 1 + px);
  const bottom = Math.min(h, y1 + 1 + py);
  return { x: left, y: top, w: right - left, h: bottom - top };
}

// ── 배경 지우기 다듬기 ───────────────────────────────────────
// 인물 분리 모델은 진짜 사람 사진용이라 캐릭터·일러스트에선 배경을 반쯤 남긴다(회색 얼룩).
// 그런 그림은 대개 배경이 한 가지 색이라, 가장자리 색으로 바깥부터 메워 지우는 쪽이 훨씬 깨끗하다.

const dist2 = (d: Uint8ClampedArray, i: number, c: readonly number[]) => {
  const r = d[i * 4] - c[0];
  const g = d[i * 4 + 1] - c[1];
  const b = d[i * 4 + 2] - c[2];
  return r * r + g * g + b * b;
};

/** 테두리 픽셀의 70% 이상이 (거의) 투명하면 true. */
export function transparentBorder(rgba: Uint8ClampedArray, w: number, h: number): boolean {
  let n = 0;
  let clear = 0;
  for (let x = 0; x < w; x++) {
    for (const y of [0, h - 1]) {
      n++;
      if (rgba[(y * w + x) * 4 + 3] < 16) clear++;
    }
  }
  for (let y = 1; y < h - 1; y++) {
    for (const x of [0, w - 1]) {
      n++;
      if (rgba[(y * w + x) * 4 + 3] < 16) clear++;
    }
  }
  return clear >= n * 0.7;
}

/** 테두리 픽셀의 70% 이상이 한 색(±tol)이면 그 색. 아니면(사진 배경) null. */
export function plainBackground(rgba: Uint8ClampedArray, w: number, h: number, tol = 40): [number, number, number] | null {
  const idx: number[] = [];
  for (let x = 0; x < w; x++) idx.push(x, (h - 1) * w + x);
  for (let y = 1; y < h - 1; y++) idx.push(y * w, y * w + w - 1);
  const med = (k: number) => {
    const v = idx.map((i) => rgba[i * 4 + k]).sort((a, b) => a - b);
    return v[v.length >> 1];
  };
  const c: [number, number, number] = [med(0), med(1), med(2)];
  const near = idx.filter((i) => dist2(rgba, i, c) <= tol * tol).length;
  return near >= idx.length * 0.7 ? c : null;
}

/** 테두리에서 시작해 배경색(±tol)으로 이어진 곳을 1 로. 테두리선으로 막힌 안쪽(캐릭터의 흰 얼굴)은 안 닿는다. */
export function floodBackground(rgba: Uint8ClampedArray, w: number, h: number, bg: readonly number[], tol = 48): Uint8Array {
  const out = new Uint8Array(w * h);
  const stack: number[] = [];
  const tt = tol * tol;
  const push = (i: number) => {
    if (out[i] || dist2(rgba, i, bg) > tt) return;
    out[i] = 1;
    stack.push(i);
  };
  for (let x = 0; x < w; x++) {
    push(x);
    push((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    push(y * w);
    push(y * w + w - 1);
  }
  while (stack.length) {
    const i = stack.pop()!;
    const x = i % w;
    if (x > 0) push(i - 1);
    if (x < w - 1) push(i + 1);
    if (i >= w) push(i - w);
    if (i < w * (h - 1)) push(i + w);
  }
  return out;
}

/** 0.5 이상인 덩어리 중 가장 큰 것의 15% 보다 작은 덩어리(떨어진 얼룩)는 지운다. */
export function dropSpecks(alpha: Float32Array, w: number, h: number): Float32Array {
  const label = new Int32Array(w * h);
  const sizes: number[] = [0];
  for (let s = 0; s < w * h; s++) {
    if (label[s] || alpha[s] < 0.5) continue;
    const id = sizes.length;
    let n = 0;
    const stack = [s];
    label[s] = id;
    while (stack.length) {
      const i = stack.pop()!;
      n++;
      const x = i % w;
      for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
        if (j < 0 || j >= w * h || label[j] || alpha[j] < 0.5) continue;
        label[j] = id;
        stack.push(j);
      }
    }
    sizes.push(n);
  }
  const keep = Math.max(...sizes) * 0.15;
  const out = new Float32Array(alpha);
  for (let i = 0; i < w * h; i++) {
    // 얇은 가장자리(0.5 미만)는 이웃 덩어리를 따라간다 — 지워진 덩어리 옆이면 같이 지운다.
    if (label[i] ? sizes[label[i]] < keep : alpha[i] > 0 && !nearKept(i)) out[i] = 0;
  }
  return out;

  function nearKept(i: number) {
    const x = i % w;
    for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w, i]) {
      if (j < 0 || j >= w * h) continue;
      if (label[j] && sizes[label[j]] >= keep) return true;
    }
    return false;
  }
}

/**
 * 모델 마스크 + 그림 색으로 최종 알파(0..1).
 * - 모델 값은 0.4~0.6 사이만 부드럽게 — 반쯤 자신 없는 회색 얼룩이 반투명으로 남지 않게.
 * - 배경이 한 색이면: 바깥에서 메운 배경은 지우고 나머지는 남긴다. 모델이 아주 확신하는 곳(0.9↑, 흰 벽 앞 흰 옷)만 되살린다.
 * - 마지막에 떨어진 얼룩을 지운다.
 */
export function refineAlpha(seg: Float32Array, rgba: Uint8ClampedArray, w: number, h: number): Float32Array {
  const a = new Float32Array(w * h);
  // 이미 배경이 투명한 그림(스티커·캐릭터 png)은 그 투명도가 정답이다. 투명한 곳은 대개 rgb 가 검정이라
  // 모델 마스크를 덮어쓰면 검은 얼룩이 드러난다.
  if (transparentBorder(rgba, w, h)) {
    for (let i = 0; i < w * h; i++) a[i] = rgba[i * 4 + 3] / 255;
    return dropSpecks(a, w, h);
  }
  const bg = plainBackground(rgba, w, h);
  const flood = bg ? floodBackground(rgba, w, h, bg) : null;
  for (let i = 0; i < w * h; i++) {
    const p = Math.min(1, Math.max(0, (seg[i] - 0.4) / 0.2));
    const s = p * p * (3 - 2 * p);
    // 반투명 픽셀이 섞인 그림이면 원래 투명도보다 진해지지 않게.
    a[i] = (flood ? (flood[i] ? (seg[i] >= 0.9 ? 1 : 0) : 1) : s) * (rgba[i * 4 + 3] / 255);
  }
  if (flood) softenEdge(a, w, h);
  return dropSpecks(a, w, h);
}

/** 메워 지운 경계는 계단이 져서, 경계 픽셀만 이웃 평균으로 한 번 누그러뜨린다. */
function softenEdge(a: Float32Array, w: number, h: number) {
  const src = new Float32Array(a);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const n = src[i - 1] + src[i + 1] + src[i - w] + src[i + w];
      if (n === 0 || n === 4) continue;
      a[i] = (src[i] * 4 + n) / 8;
    }
  }
}
