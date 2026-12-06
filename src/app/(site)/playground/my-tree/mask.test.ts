import { describe, expect, it } from "vitest";

import { maskBounds, plainBackground, refineAlpha } from "./mask";

function rect(w: number, h: number, x0: number, y0: number, x1: number, y1: number) {
  const m = new Float32Array(w * h);
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) m[y * w + x] = 1;
  return m;
}

describe("maskBounds", () => {
  it("빈 마스크면 사람이 없다", () => {
    expect(maskBounds(new Float32Array(100 * 100), 100, 100)).toBeNull();
  });

  it("사람 픽셀이 1% 미만이면 없는 걸로 본다", () => {
    expect(maskBounds(rect(100, 100, 10, 10, 13, 13), 100, 100)).toBeNull();
  });

  it("사람 영역을 2% 여백을 둘러 감싼다", () => {
    expect(maskBounds(rect(100, 200, 30, 40, 70, 180), 100, 200)).toEqual({ x: 28, y: 36, w: 44, h: 148 });
  });

  it("여백은 그림 밖으로 나가지 않는다", () => {
    expect(maskBounds(rect(100, 100, 0, 0, 100, 100), 100, 100)).toEqual({ x: 0, y: 0, w: 100, h: 100 });
  });
});

/** 배경색 bg 위에 테두리(검정)를 두른 흰 동그라미 캐릭터 — 안쪽은 배경과 같은 색. */
function character(w: number, h: number, bg: number[]) {
  const d = new Uint8ClampedArray(w * h * 4);
  const cx = w / 2;
  const cy = h / 2;
  const r = w * 0.3;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dd = Math.hypot(x - cx, y - cy);
      const c = dd < r - 2 ? [255, 255, 255] : dd < r ? [0, 0, 0] : bg;
      d.set([...c, 255], (y * w + x) * 4);
    }
  }
  return d;
}

describe("plainBackground", () => {
  it("한 색 배경이면 그 색", () => {
    expect(plainBackground(character(60, 60, [40, 40, 40]), 60, 60)).toEqual([40, 40, 40]);
  });
  it("가장자리 색이 제각각이면(사진) null", () => {
    const d = new Uint8ClampedArray(60 * 60 * 4);
    for (let i = 0; i < 60 * 60; i++) d.set([(i * 37) % 256, (i * 91) % 256, (i * 13) % 256, 255], i * 4);
    expect(plainBackground(d, 60, 60)).toBeNull();
  });
});

describe("refineAlpha", () => {
  it("모델이 반쯤만 잡은 일러스트도 한 색 배경은 지우고, 테두리 안 흰 얼굴은 남긴다", () => {
    const w = 60;
    const rgba = character(w, w, [255, 255, 255]);
    // 모델은 캐릭터를 0.45 정도로만 보고, 오른쪽 배경 한쪽엔 0.5 얼룩을 남긴 경우
    const seg = new Float32Array(w * w);
    for (let i = 0; i < w * w; i++) seg[i] = i % w > 50 ? 0.5 : 0.45;
    const a = refineAlpha(seg, rgba, w, w);
    expect(a[30 * w + 30]).toBe(1); // 얼굴 한가운데(배경과 같은 흰색)
    expect(a[30 * w + 55]).toBe(0); // 오른쪽 배경 얼룩
    expect(a[2 * w + 2]).toBe(0); // 구석 배경
  });

  it("배경이 투명한 png 는 원래 투명도를 쓴다 — 투명한 검정이 얼룩으로 드러나지 않는다", () => {
    const w = 60;
    const rgba = character(w, w, [0, 0, 0]);
    for (let y = 0; y < w; y++)
      for (let x = 0; x < w; x++) if (Math.hypot(x - 30, y - 30) >= 18) rgba[(y * w + x) * 4 + 3] = 0;
    // 모델이 투명한 오른쪽을 사람으로 착각한 경우
    const seg = new Float32Array(w * w);
    for (let i = 0; i < w * w; i++) seg[i] = i % w > 40 ? 0.8 : 0.3;
    const a = refineAlpha(seg, rgba, w, w);
    expect(a[30 * w + 30]).toBe(1);
    expect(a[30 * w + 13]).toBe(1); // 검은 테두리는 남는다
    expect(a[30 * w + 55]).toBe(0);
  });

  it("사진 배경이면 모델 마스크를 따르고, 떨어진 작은 얼룩은 버린다", () => {
    const w = 60;
    const rgba = new Uint8ClampedArray(w * w * 4);
    for (let i = 0; i < w * w; i++) rgba.set([(i * 37) % 256, (i * 91) % 256, (i * 13) % 256, 255], i * 4);
    const seg = rect(w, w, 20, 10, 40, 60);
    seg[3 * w + 3] = 1; // 구석 한 점
    const a = refineAlpha(seg, rgba, w, w);
    expect(a[30 * w + 30]).toBe(1);
    expect(a[3 * w + 3]).toBe(0);
    expect(a[30 * w + 5]).toBe(0);
  });
});
