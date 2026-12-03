import { describe, expect, it } from "vitest";

import { coverCrop, treeLayout } from "./geometry";

describe("treeLayout", () => {
  const L = treeLayout(1080, 1350);

  it("여섯 칸이 위에서부터 1·2·3 줄로 놓인다", () => {
    expect(L.slots).toHaveLength(6);
    const rows = new Map<number, number[]>();
    for (const s of L.slots) rows.set(s.cy, [...(rows.get(s.cy) ?? []), s.cx]);
    const ys = [...rows.keys()].sort((a, b) => a - b);
    expect(ys.map((y) => rows.get(y)!.length)).toEqual([1, 2, 3]);
    for (const y of ys) {
      const xs = rows.get(y)!;
      expect(xs.reduce((a, b) => a + b, 0) / xs.length).toBeCloseTo(540);
    }
  });

  it("칸끼리 겹치지 않고 모두 캔버스 안에 있다", () => {
    for (const [i, a] of L.slots.entries()) {
      expect(a.cx - a.r).toBeGreaterThanOrEqual(0);
      expect(a.cx + a.r).toBeLessThanOrEqual(1080);
      expect(a.cy - a.r).toBeGreaterThanOrEqual(0);
      expect(a.cy + a.r).toBeLessThanOrEqual(1350);
      for (const b of L.slots.slice(i + 1)) {
        expect(Math.hypot(a.cx - b.cx, a.cy - b.cy)).toBeGreaterThanOrEqual(a.r + b.r);
      }
    }
  });

  it("별은 맨 위, 줄기는 맨 아래 줄 밑", () => {
    const ys = L.slots.map((s) => s.cy);
    expect(L.star.cy).toBeLessThan(Math.min(...ys));
    expect(L.trunk.y).toBeGreaterThan(Math.max(...ys));
    expect(L.caption.y).toBeGreaterThan(L.trunk.y);
  });
});

describe("coverCrop", () => {
  it("가로로 긴 사진은 가운데 정사각형", () => {
    expect(coverCrop(4000, 3000)).toEqual({ sx: 500, sy: 0, size: 3000 });
  });
  it("세로로 긴 사진은 가운데 정사각형", () => {
    expect(coverCrop(3000, 4000)).toEqual({ sx: 0, sy: 500, size: 3000 });
  });
});
