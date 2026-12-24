import { describe, expect, it } from "vitest";

import { DAY_OFF, phaseAt } from "./clock";

const kst = (t: string) => Date.parse(`${t}+09:00`);

describe("28일 휴가권 날짜", () => {
  it("한국 시간 28일 0시에 휴가 당일이 된다", () => {
    expect(phaseAt(kst("2026-12-24T11:30:00"))).toBe("before");
    expect(phaseAt(kst("2026-12-27T23:59:59.999"))).toBe("before");
    expect(phaseAt(kst("2026-12-28T00:00:00"))).toBe("today");
  });

  it("29일이 되면 이미 쓴 휴가권이다", () => {
    expect(phaseAt(kst("2026-12-28T23:59:59"))).toBe("today");
    expect(phaseAt(kst("2026-12-29T00:00:00"))).toBe("past");
  });

  it("28일은 월요일이라 금요일 크리스마스부터 나흘이 이어진다", () => {
    const weekday = (t: number) => new Intl.DateTimeFormat("ko", { weekday: "short", timeZone: "Asia/Seoul" }).format(t);
    expect(weekday(DAY_OFF)).toBe("월");
    expect(weekday(kst("2026-12-25T00:00:00"))).toBe("금");
  });
});
