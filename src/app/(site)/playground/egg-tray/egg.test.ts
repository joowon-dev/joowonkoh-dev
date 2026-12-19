import { describe, expect, it } from "vitest";

import { ageAt, dhms, eggLine, koreanAge, parseBirth, stageFor, turns, wonFor, yearsDays } from "./egg";
import { readTarget, targetQuery } from "./link";

/** 한국 시간으로 y-m-d h:mi 의 순간 */
const kst = (y: number, m: number, d: number, h = 0, mi = 0) => Date.UTC(y, m - 1, d, h - 9, mi);

describe("parseBirth", () => {
  const now = kst(2026, 12, 18, 12);
  it("두 꼴을 다 읽는다", () => {
    expect(parseBirth("19960505", now)).toEqual({ y: 1996, m: 5, d: 5 });
    expect(parseBirth("1996-05-05", now)).toEqual({ y: 1996, m: 5, d: 5 });
  });
  it("없는 날짜·미래·이상한 값은 버린다", () => {
    expect(parseBirth("19970229", now)).toBeNull();
    expect(parseBirth("19961332", now)).toBeNull();
    expect(parseBirth("20261219", now)).toBeNull();
    expect(parseBirth("18991231", now)).toBeNull();
    expect(parseBirth("abc", now)).toBeNull();
    expect(parseBirth(null, now)).toBeNull();
  });
  it("오늘 태어난 건 된다", () => {
    expect(parseBirth("20261218", now)).not.toBeNull();
  });
});

describe("ageAt", () => {
  const b = { y: 1996, m: 5, d: 5 };
  it("생일 0시(KST)에 딱 정수가 된다", () => {
    expect(ageAt(b, kst(2026, 5, 5))).toBe(30);
    expect(ageAt(b, kst(2026, 5, 5) - 1)).toBeLessThan(30);
    expect(ageAt(b, kst(2026, 5, 5) - 1)).toBeGreaterThan(29.999);
  });
  it("생일 사이를 고르게 채운다", () => {
    expect(ageAt(b, kst(2026, 12, 18))).toBeCloseTo(30 + 227 / 365, 6);
  });
  it("UTC 로는 전날이어도 한국 날짜를 따른다", () => {
    // 한국 5월 5일 08시 = UTC 5월 4일 23시
    expect(Math.floor(ageAt(b, kst(2026, 5, 5, 8)))).toBe(30);
  });
  it("2월 29일생은 평년에 3월 1일 0시에 한 살 먹는다", () => {
    const leap = { y: 2000, m: 2, d: 29 };
    expect(Math.floor(ageAt(leap, kst(2030, 2, 28, 23, 59)))).toBe(29);
    expect(ageAt(leap, kst(2030, 3, 1))).toBe(30);
    expect(ageAt(leap, kst(2028, 2, 29))).toBe(28);
  });
});

describe("나머지 계산", () => {
  const b = { y: 1996, m: 5, d: 5 };
  it("세는 나이", () => {
    expect(koreanAge(b, kst(2026, 1, 1))).toBe(31);
  });
  it("서른 되는 순간", () => {
    expect(turns(b, 30)).toBe(kst(2026, 5, 5));
  });
  it("n살 m일", () => {
    expect(yearsDays(b, kst(2026, 5, 6, 3))).toEqual({ years: 30, days: 1 });
  });
  it("계란 상태·값", () => {
    expect(stageFor(30).name).toBe("맥반석 계란");
    expect(stageFor(29.9).name).toBe("삶은 지 좀 된 계란");
    expect(stageFor(3).name).toBe("날계란");
    expect(wonFor(30)).toBe(7000);
  });
  it("계란마다 말이 있다", () => {
    expect(eggLine(30)).toContain("한판 완성");
    expect(eggLine(3)).toContain("3번째");
    expect(eggLine(31)).toContain("2판째 1번째");
  });
  it("dhms", () => {
    expect(dhms(86_400_000 + 3_723_000)).toBe("1일 01:02:03");
    expect(dhms(-5)).toBe("0일 00:00:00");
  });
});

describe("link", () => {
  it("오가며 그대로", () => {
    const q = new URLSearchParams(targetQuery({ name: " 김 철수 ", birth: { y: 1996, m: 5, d: 5 }, from: "주원" }));
    expect(q.get("b")).toBe("19960505");
    expect(readTarget(q)).toEqual({ name: "김 철수", birth: { y: 1996, m: 5, d: 5 }, from: "주원" });
  });
  it("이름이 없으면 「친구」, 생일이 틀리면 없음", () => {
    expect(readTarget(new URLSearchParams("b=19960505"))?.name).toBe("친구");
    expect(readTarget(new URLSearchParams("n=a&b=1996"))).toBeNull();
  });
  it("이름은 10자까지", () => {
    expect(readTarget(new URLSearchParams(`n=${"가".repeat(20)}&b=19960505`))?.name).toHaveLength(10);
  });
});
