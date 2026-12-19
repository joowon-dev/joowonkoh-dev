import { describe, expect, it } from "vitest";

import { ageAt, dhms, eggLine, koreanAge, parseBirth, stageFor, turns, wonFor, yearsDays } from "./egg";
import { ageOf, ageQuery, parseAge, readTarget, yearFrac } from "./link";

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
  const now = kst(2026, 12, 18, 12);
  it("나이 링크: 올해 지난 만큼 계란을 더 채운다", () => {
    const t = readTarget(new URLSearchParams(ageQuery(30, now)), now)!;
    expect(t.kind).toBe("age");
    // 12월 18일 12시(KST) = 올해의 351.5/365
    expect(ageOf(t, now)).toBeCloseTo(30 + 351.5 / 365, 6);
    expect(yearFrac(kst(2026, 1, 1))).toBe(0);
  });
  it("작년에 만든 링크를 올해 열면 한 알 더", () => {
    const t = readTarget(new URLSearchParams(ageQuery(30, kst(2025, 12, 31, 23))), kst(2026, 1, 1, 1))!;
    expect(Math.floor(ageOf(t, kst(2026, 1, 1, 1)))).toBe(31);
  });
  it("t 가 없거나 미래면 지금 만든 것", () => {
    expect(Math.floor(ageOf(readTarget(new URLSearchParams("a=30"), now)!, now))).toBe(30);
    expect(Math.floor(ageOf(readTarget(new URLSearchParams(`a=30&t=${(Math.floor(now / 1000) + 99999999).toString(36)}`), now)!, now))).toBe(30);
  });
  it("나이는 1~120 정수만", () => {
    expect(parseAge("30")).toBe(30);
    expect(parseAge(" 7 ")).toBe(7);
    expect(parseAge("0")).toBeNull();
    expect(parseAge("121")).toBeNull();
    expect(parseAge("29.5")).toBeNull();
    expect(parseAge("")).toBeNull();
    expect(readTarget(new URLSearchParams("a=abc"), now)).toBeNull();
  });
  it("옛 생일 링크도 읽는다", () => {
    const t = readTarget(new URLSearchParams("n=%EA%B9%80&b=19960505&f=x"), now)!;
    expect(t).toMatchObject({ kind: "birth", name: "김", from: "x", birth: { y: 1996, m: 5, d: 5 } });
    expect(ageOf(t, kst(2026, 5, 5))).toBe(30);
  });
  it("이름은 10자까지", () => {
    expect(readTarget(new URLSearchParams(`n=${"가".repeat(20)}&b=19960505`), now)?.name).toHaveLength(10);
  });
});
