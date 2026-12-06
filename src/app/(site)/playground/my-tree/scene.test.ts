import { describe, expect, it } from "vitest";

import { fitFigure, treeLayout, wrapLines } from "./layoutText";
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

describe("fitFigure", () => {
  it("세로로 긴 사람은 정해진 높이 그대로", () => {
    expect(fitFigure(200, 500, 240, 162)).toEqual({ w: 96, h: 240 });
  });
  it("옆으로 넓은 그림은 폭을 막고 높이를 비율대로 줄인다", () => {
    const f = fitFigure(900, 300, 240, 162);
    expect(f.w).toBe(162);
    expect(f.h).toBeCloseTo(54);
  });
});

describe("wrapLines", () => {
  const measure = (s: string) => [...s].length * 10;
  it("폭에 맞춰 줄을 나누고 줄바꿈을 지킨다", () => {
    expect(wrapLines("가나다라마바\n사", measure, 40, 4)).toEqual(["가나다라", "마바", "사"]);
  });
  it("줄이 넘치면 마지막 줄을 …로 끝낸다", () => {
    const lines = wrapLines("가".repeat(30), measure, 40, 3);
    expect(lines).toHaveLength(3);
    expect(lines[2].endsWith("…")).toBe(true);
    expect(measure(lines[2])).toBeLessThanOrEqual(40);
  });
});

describe("treeLayout", () => {
  const W = 540;
  const H = 960;
  const overlap = (l: ReturnType<typeof treeLayout>) => 1 - (l.pos[2].x - l.pos[1].x) / l.fw;

  it("세로로 긴 사람 사진은 빼곡하게(어깨가 겹친다)", () => {
    const l = treeLayout(45, 100, W, H);
    expect(l.fh).toBeCloseTo(0.27 * H);
    expect(overlap(l)).toBeGreaterThan(0.35);
  });

  it("동글동글 넓은 그림은 가장자리만 겹치고, 맨 아랫줄이 무대 안에 들어온다", () => {
    for (const [w, h] of [[100, 100], [140, 100], [300, 100]]) {
      const l = treeLayout(w, h, W, H);
      expect(overlap(l)).toBeLessThan(0.2);
      expect(l.pos[3].x - l.fw / 2).toBeGreaterThanOrEqual(0);
      expect(l.pos[5].x + l.fw / 2).toBeLessThanOrEqual(W);
    }
  });

  it("위에서부터 1·2·3, 아랫줄일수록 아래", () => {
    const l = treeLayout(100, 100, W, H);
    expect(l.pos[0].y).toBeLessThan(l.pos[1].y);
    expect(l.pos[1].y).toBe(l.pos[2].y);
    expect(l.pos[2].y).toBeLessThan(l.pos[4].y);
  });
});

