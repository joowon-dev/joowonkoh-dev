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
