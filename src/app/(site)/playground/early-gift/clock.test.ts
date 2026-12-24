import { describe, expect, it } from "vitest";

import { countdown, phaseAt } from "./clock";

const kst = (t: string) => Date.parse(`${t}+09:00`);

describe("2시 퇴근권 시계", () => {
  it("한국 시간 2시 정각에 퇴근으로 바뀐다", () => {
    expect(phaseAt(kst("2026-12-24T13:59:59.999"))).toBe("wait");
    expect(phaseAt(kst("2026-12-24T14:00:00"))).toBe("go");
    expect(phaseAt(Date.parse("2026-12-24T05:00:00Z"))).toBe("go");
  });

  it("크리스마스가 되면 이미 쓴 퇴근권이다", () => {
    expect(phaseAt(kst("2026-12-24T23:59:59"))).toBe("go");
    expect(phaseAt(kst("2026-12-25T00:00:00"))).toBe("past");
  });

  it("남은 시간을 시:분:초로 센다", () => {
    expect(countdown(kst("2026-12-24T10:47:15"))).toBe("03:12:45");
    expect(countdown(kst("2026-12-24T13:59:59.500"))).toBe("00:00:01");
    expect(countdown(kst("2026-12-24T15:00:00"))).toBe("00:00:00");
  });
});
