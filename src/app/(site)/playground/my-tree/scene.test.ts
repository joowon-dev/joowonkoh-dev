import { describe, expect, it } from "vitest";

import { FIGURES, TIMING, sceneAt } from "./scene";

describe("FIGURES", () => {
  it("위에서부터 1·2·3 명, 줄마다 가운데 정렬", () => {
    const rows = [0, 1, 2].map((r) => FIGURES.filter((f) => f.row === r));
    expect(rows.map((r) => r.length)).toEqual([1, 2, 3]);
    for (const r of rows) {
      expect(r.reduce((a, f) => a + f.x, 0) / r.length).toBeCloseTo(0.5);
    }
    expect(rows[0][0].y).toBeLessThan(rows[1][0].y);
    expect(rows[1][0].y).toBeLessThan(rows[2][0].y);
  });
});

describe("TIMING", () => {
  it("위 줄부터 차례로 떨어지고, 별 → 가랜드 → 메시지 순서", () => {
    expect(TIMING.drop).toHaveLength(6);
    for (let i = 1; i < 6; i++) expect(TIMING.drop[i]).toBeGreaterThan(TIMING.drop[i - 1]);
    const order = FIGURES.map((f) => f.row);
    expect([...order].sort()).toEqual(order);
    expect(TIMING.star).toBeGreaterThan(TIMING.drop[5]);
    expect(TIMING.garland[0]).toBeGreaterThan(TIMING.star);
    expect(TIMING.message).toBeGreaterThan(TIMING.stickers);
    expect(TIMING.end).toBeGreaterThan(TIMING.message);
  });
});

describe("sceneAt", () => {
  it("처음엔 아무도 없다", () => {
    const s = sceneAt(0);
    expect(s.figures.every((f) => f.alpha === 0)).toBe(true);
    expect([s.star, s.garland, s.snow, s.stickers, s.message]).toEqual([0, 0, 0, 0, 0]);
  });

  it("끝나면 모두 제자리, 장식도 다 나와 있다", () => {
    const s = sceneAt(TIMING.end);
    s.figures.forEach((f, i) => {
      expect(f.alpha).toBe(1);
      expect(f.y).toBeCloseTo(FIGURES[i].y);
      expect(f.x).toBeCloseTo(FIGURES[i].x);
    });
    expect([s.star, s.garland, s.snow, s.stickers, s.message]).toEqual([1, 1, 1, 1, 1]);
  });

  it("한 번 나타난 사람은 사라지지 않는다", () => {
    let prev = sceneAt(0);
    for (let t = 0.05; t <= TIMING.end; t += 0.05) {
      const s = sceneAt(t);
      s.figures.forEach((f, i) => expect(f.alpha).toBeGreaterThanOrEqual(prev.figures[i].alpha));
      expect(s.message).toBeGreaterThanOrEqual(prev.message);
      prev = s;
    }
  });

  it("떨어지는 중엔 제자리보다 위에 있다", () => {
    const s = sceneAt(TIMING.drop[0] + 0.05);
    expect(s.figures[0].alpha).toBeGreaterThan(0);
    expect(s.figures[0].y).toBeLessThan(FIGURES[0].y);
  });
});
