import { describe, expect, it } from "vitest";

import { CYCLE_MS, IDLE, INT_PAUSE_MS, type Mode, type Motor, placeWipers, stepMotor, sweeps, wiperAngle } from "./wiper";

const DASH = 64;
const SCREENS: [number, number][] = [
  [390, 844], // 아이폰 세로
  [844, 390], // 아이폰 가로
  [768, 1024],
  [1440, 900],
  [2560, 1080], // 울트라와이드
];

describe("와이퍼 자리", () => {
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

  it("한 번 왕복은 쉬는 자리에서 시작해 쉬는 자리로 돌아온다", () => {
    const [wp] = placeWipers(390, 844, DASH);
    expect(wiperAngle(wp, 0)).toBeCloseTo(wp.a0);
    expect(wiperAngle(wp, 0.5)).toBeCloseTo(wp.a1);
    expect(wiperAngle(wp, 1)).toBeCloseTo(wp.a0);
  });
});

/** now 를 0 부터 dt 씩 늘리며 모터를 돌려 왕복이 시작된 시각들을 모은다 */
function run(mode: Mode | ((t: number) => Mode), until: number, init: Motor = IDLE, dt = 10) {
  let m = init;
  const starts: number[] = [];
  for (let t = 0; t <= until; t += dt) {
    const r = stepMotor(m, typeof mode === "function" ? mode(t) : mode, t);
    m = r.motor;
    if (r.started) starts.push(t);
  }
  return { starts, motor: m };
}

describe("모터", () => {
  it("OFF 면 가만히 있다", () => {
    expect(run("off", 5000).starts).toEqual([]);
  });

  it("LO·HI 는 쉬지 않고 이어서 닦고, HI 가 더 빠르다", () => {
    const lo = run("lo", 5000).starts;
    const hi = run("hi", 5000).starts;
    expect(lo[1] - lo[0]).toBe(CYCLE_MS.lo);
    expect(hi.length).toBeGreaterThan(lo.length);
  });

  it("INT 는 바로 한 번 닦고, 그다음부터는 쉬었다 닦는다", () => {
    const s = run("int", 10000).starts;
    expect(s[0]).toBe(0);
    expect(s[1] - s[0]).toBe(CYCLE_MS.int + INT_PAUSE_MS);
  });

  it("MIST 는 한 번만 닦는다", () => {
    expect(run("off", 6000, { ...IDLE, mist: true }).starts).toEqual([0]);
  });

  it("도는 중에 OFF 로 돌려도 그 왕복은 끝까지 간다", () => {
    const { starts, motor } = run((t) => (t < 300 ? "lo" : "off"), 4000);
    expect(starts).toEqual([0]);
    expect(motor.start).toBeNull();
  });
});
