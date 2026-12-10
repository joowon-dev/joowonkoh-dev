import { describe, expect, it } from "vitest";

import { pairLine } from "./pair";
import { findResult } from "./results";

const r = (k: string) => findResult(k)!;

describe("pairLine", () => {
  it("같은 칸 / 친구가 위 / 내가 위 / 차이 큼 — 문구가 다 다르다", () => {
    const lines = [pairLine(r("5"), r("5")), pairLine(r("7"), r("5")), pairLine(r("5"), r("7")), pairLine(r("99"), r("0"))];
    for (const l of lines) expect(l.length).toBeGreaterThan(0);
    expect(new Set(lines).size).toBe(4);
  });
});
