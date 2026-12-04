import { describe, expect, it } from "vitest";

import { placeWipers, sweeps, wiperAngle } from "./wiper";

const DASH = 88;
const SCREENS: [number, number][] = [
  [390, 844], // 아이폰 세로
  [844, 390], // 아이폰 가로
  [768, 1024],
  [1440, 900],
  [2560, 1080], // 울트라와이드
];

describe("와이퍼", () => {
  it.each(SCREENS)("%ix%i 유리를 남김없이 쓴다", (w, h) => {
    const wipers = placeWipers(w, h, DASH);
    const missed: [number, number][] = [];
    for (let y = 0; y <= h - DASH; y += 6) {
      for (let x = 0; x <= w; x += 6) {
        if (!wipers.some((wp) => sweeps(wp, x, y))) missed.push([x, y]);
      }
    }
    expect(missed).toEqual([]);
  });

  it("쉬는 자리에서 시작해 쉬는 자리로 돌아온다", () => {
    const [wp] = placeWipers(390, 844, DASH);
    expect(wiperAngle(wp, 0)).toBeCloseTo(wp.a0);
    expect(wiperAngle(wp, 1)).toBeCloseTo(wp.a0);
    // 첫 왕복의 꼭대기
    expect(wiperAngle(wp, 0.25)).toBeCloseTo(wp.a1);
  });
});
