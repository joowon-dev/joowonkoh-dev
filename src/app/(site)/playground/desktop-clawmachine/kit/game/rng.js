// 씨 있는 난수(mulberry32). 엔진은 Math.random() 을 쓰지 않는다 — 같은 씨면 같은 판이 나와야 테스트가 선다.
export function makeRng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
