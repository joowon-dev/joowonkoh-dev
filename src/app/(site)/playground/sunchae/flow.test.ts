import { describe, expect, it } from "vitest";

import { nextQ, pick, viewFor } from "./flow";

describe("viewFor — 주소의 q 와 지금까지 고른 답으로 화면을 정한다", () => {
  it("q 가 없으면 시작 화면", () => {
    expect(viewFor(null, 0)).toEqual({ kind: "intro" });
  });
  it("q=n 은 n번째 질문, 앞 질문 답이 다 있어야 한다", () => {
    expect(viewFor("1", 0)).toEqual({ kind: "q", step: 0 });
    expect(viewFor("3", 2)).toEqual({ kind: "q", step: 2 });
    expect(viewFor("3", 5)).toEqual({ kind: "q", step: 2 });
  });
  it("새로고침으로 답이 사라졌으면 시작 화면", () => {
    expect(viewFor("5", 0)).toEqual({ kind: "intro" });
    expect(viewFor("done", 3)).toEqual({ kind: "intro" });
  });
  it("done 은 12개 다 답했을 때만 결과", () => {
    expect(viewFor("done", 12)).toEqual({ kind: "done" });
  });
  it("이상한 q 는 시작 화면", () => {
    for (const q of ["0", "13", "abc", "-1", "1.5"]) expect(viewFor(q, 12)).toEqual({ kind: "intro" });
  });
});

describe("pick — 고친 답만 바꾸고 뒤 답은 남긴다", () => {
  it("뒤로 가서 고치면 그 자리만 바뀐다", () => {
    expect(pick([1, 2, 3], 1, 0)).toEqual([1, 0, 3]);
  });
  it("처음 답하면 붙는다", () => {
    expect(pick([1, 2], 2, 3)).toEqual([1, 2, 3]);
  });
});

describe("nextQ", () => {
  it("다음 질문 번호, 마지막 다음은 done", () => {
    expect(nextQ(0)).toBe("2");
    expect(nextQ(11)).toBe("done");
  });
});
