import { describe, expect, it } from "vitest";

import { QUESTIONS } from "./questions";
import { RESULTS, findResult } from "./results";
import { bandFor, maxScore, resultFor } from "./score";

const lowest = QUESTIONS.map((q) => q.choices.findIndex((c) => c.score === Math.min(...q.choices.map((x) => x.score))));
const highest = QUESTIONS.map((q) => q.choices.findIndex((c) => c.score === Math.max(...q.choices.map((x) => x.score))));

describe("질문", () => {
  it("12개, 상황 8 + 성격 4, 보기 3~4개, 최저점 0", () => {
    expect(QUESTIONS).toHaveLength(12);
    expect(QUESTIONS.filter((q) => q.kind === "work")).toHaveLength(8);
    expect(QUESTIONS.filter((q) => q.kind === "self")).toHaveLength(4);
    for (const q of QUESTIONS) {
      expect(q.choices.length).toBeGreaterThanOrEqual(3);
      expect(q.choices.length).toBeLessThanOrEqual(4);
      expect(Math.min(...q.choices.map((c) => c.score))).toBe(0);
    }
  });
});

describe("보기 자리", () => {
  it("같은 자리만 골라서는 99순채가 나오지 않는다", () => {
    for (let pos = 0; pos < 4; pos++) {
      const picks = QUESTIONS.map((q) => Math.min(pos, q.choices.length - 1));
      expect(resultFor(picks).key).not.toBe("99");
      expect(resultFor(picks).key).not.toBe("30");
    }
  });
});

describe("결과 칸", () => {
  it("10칸, 오름차순 키", () => {
    expect(RESULTS.map((r) => r.key)).toEqual(["0", "0-5", "1", "2", "3", "5", "7", "10", "30", "99"]);
  });
  it("findResult", () => {
    expect(findResult("0-5")?.label).toBe("0.5");
    expect(findResult("abc")).toBeNull();
    expect(findResult(null)).toBeNull();
    expect(findResult("2")?.origin).toBe(true);
  });
  it("짝꿍은 다른 칸이고 존재한다", () => {
    for (const r of RESULTS) {
      expect(r.buddy).not.toBe(r.key);
      expect(findResult(r.buddy)).not.toBeNull();
    }
  });
});

describe("점수 → 칸", () => {
  it("모두 최저점이면 0순채, 모두 최고점이면 99순채", () => {
    expect(resultFor(lowest).key).toBe("0");
    expect(resultFor(highest).key).toBe("99");
  });
  it("0..max 모든 합에서 10칸이 다 나오고 순서가 거꾸로 가지 않는다", () => {
    const seen = new Set<string>();
    let prev = -1;
    for (let t = 0; t <= maxScore(); t++) {
      const i = RESULTS.indexOf(bandFor(t));
      expect(i).toBeGreaterThanOrEqual(prev);
      prev = i;
      seen.add(RESULTS[i].key);
    }
    expect(seen.size).toBe(10);
  });
});
