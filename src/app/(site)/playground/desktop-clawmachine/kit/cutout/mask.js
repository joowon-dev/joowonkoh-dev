// 마스크 다루기(순수). 마스크는 w*h 의 Uint8Array, 255 = 남김.

/** 경계를 radius 픽셀 상자 흐림으로 부드럽게. */
export function featherMask(mask, w, h, radius = 1) {
  if (radius <= 0) return mask.slice()
  const tmp = new Float32Array(w * h)
  const out = new Uint8Array(w * h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let s = 0, n = 0
    for (let k = -radius; k <= radius; k++) {
      const xx = x + k
      if (xx < 0 || xx >= w) continue
      s += mask[y * w + xx]; n++
    }
    tmp[y * w + x] = s / n
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let s = 0, n = 0
    for (let k = -radius; k <= radius; k++) {
      const yy = y + k
      if (yy < 0 || yy >= h) continue
      s += tmp[yy * w + x]; n++
    }
    out[y * w + x] = Math.round(s / n)
  }
  return out
}

/** 알파에 마스크를 곱한 새 픽셀. */
export function applyMask(rgba, mask) {
  const out = new Uint8ClampedArray(rgba)
  for (let p = 0; p < mask.length; p++) out[p * 4 + 3] = Math.round((rgba[p * 4 + 3] * mask[p]) / 255)
  return out
}

/** 덮은 비율과 남긴 것의 상자. 비었으면 상자는 그림 전체. */
export function maskStats(mask, w, h) {
  let n = 0, x0 = w, y0 = h, x1 = -1, y1 = -1
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (mask[y * w + x] < 128) continue
    n++
    if (x < x0) x0 = x
    if (x > x1) x1 = x
    if (y < y0) y0 = y
    if (y > y1) y1 = y
  }
  if (n === 0) return { coverage: 0, box: { x: 0, y: 0, w, h } }
  return { coverage: n / (w * h), box: { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 } }
}

/** 상자를 긴 변 size 로 그렸을 때 인형의 몸(원) 반지름. 평균 변의 0.42, 최소 size × 0.3. */
export function dollRadius(box, size) {
  const long = Math.max(box.w, box.h)
  if (long <= 0) return size * 0.3
  const scale = size / long
  const mean = ((box.w + box.h) / 2) * scale
  return Math.max(size * 0.3, 0.42 * mean)
}

/** 흐릿한 찌꺼기(64 밑)는 지우고 진한 곳(192 위)은 채운다. 사이는 0~255 로 늘린다 — u2netp 가 배경 무늬를 옅게 남기는 것을 걷어 낸다. */
export function cleanMask(mask) {
  const out = new Uint8Array(mask.length)
  for (let p = 0; p < mask.length; p++) {
    const v = mask[p]
    out[p] = v < 64 ? 0 : v >= 192 ? 255 : Math.round(((v - 64) / 128) * 255)
  }
  return out
}
