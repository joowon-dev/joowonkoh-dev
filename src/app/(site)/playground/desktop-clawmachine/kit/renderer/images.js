// 인형 그림 불러오기. 그림을 「채운 부분」 상자로 잘라 둔다 — 원(몸)의 가운데가 그림의 가운데와 맞아야 해서.
import { maskStats } from '../cutout/mask.js'

export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`그림을 못 읽었어요: ${String(url).slice(0, 60)}`))
    img.src = url
  })
}

/** 알파가 있는 부분만 잘라 낸 캔버스. */
export function trimmed(source) {
  const w = source.naturalWidth ?? source.width, h = source.naturalHeight ?? source.height
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(source, 0, 0)
  const px = ctx.getImageData(0, 0, w, h).data
  const alpha = new Uint8Array(w * h)
  for (let p = 0; p < w * h; p++) alpha[p] = px[p * 4 + 3] > 8 ? 255 : 0
  const { box } = maskStats(alpha, w, h)
  const out = document.createElement('canvas')
  out.width = box.w
  out.height = box.h
  out.getContext('2d').drawImage(c, box.x, box.y, box.w, box.h, 0, 0, box.w, box.h)
  return out
}
