import { describe, expect, it } from "vitest";

import { maskBounds } from "./mask";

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
