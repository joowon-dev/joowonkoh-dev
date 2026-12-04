import { describe, expect, it } from "vitest";

import { DETENTS, nearestDetent, RING_MAX, RING_MIN, RING_SIZES, RING_STEP, ringIndex } from "./detents";

describe("레버", () => {
  it("위가 MIST, 가운데 OFF, 아래로 갈수록 INT·LO·HI", () => {
    expect(DETENTS.map((d) => d.mode)).toEqual(["mist", "off", "int", "lo", "hi"]);
    for (let i = 1; i < DETENTS.length; i++) expect(DETENTS[i].deg).toBeLessThan(DETENTS[i - 1].deg);
  });

  it("가까운 걸쇠에 걸린다", () => {
    expect(nearestDetent(1).mode).toBe("off");
    expect(nearestDetent(7).mode).toBe("mist");
    expect(nearestDetent(-13).mode).toBe("lo");
    expect(nearestDetent(-40).mode).toBe("hi");
  });
});

describe("끝 링", () => {
  it("돌린 만큼 칸이 넘어가고 양 끝에서 멈춘다", () => {
    expect(ringIndex(0)).toBe(0);
    expect(ringIndex(RING_STEP * 0.6)).toBe(1);
    expect(ringIndex(RING_MIN)).toBe(0);
    expect(ringIndex(RING_MAX)).toBe(RING_SIZES.length - 1);
  });
});
