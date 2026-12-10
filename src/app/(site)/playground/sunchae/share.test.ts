import { describe, expect, it, vi } from "vitest";

import { shareOrCopy } from "./share";

const data = { title: "t", text: "x", url: "https://e/1" };
const abort = () => Promise.reject(Object.assign(new Error("closed"), { name: "AbortError" }));

describe("shareOrCopy", () => {
  it("공유 시트를 닫으면 복사하지 않고 끝낸다", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    expect(await shareOrCopy(data, { share: abort, writeText })).toBe("cancelled");
    expect(writeText).not.toHaveBeenCalled();
  });
  it("공유되면 shared", async () => {
    expect(await shareOrCopy(data, { share: () => Promise.resolve(), writeText: vi.fn() })).toBe("shared");
  });
  it("공유가 없으면 복사", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    expect(await shareOrCopy(data, { writeText })).toBe("copied");
    expect(writeText).toHaveBeenCalledWith("x\nhttps://e/1");
  });
  it("공유가 다른 이유로 막히면 복사로 넘어간다", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    expect(await shareOrCopy(data, { share: () => Promise.reject(new Error("NotAllowed")), writeText })).toBe("copied");
  });
  it("복사도 안 되면 manual", async () => {
    expect(await shareOrCopy(data, { writeText: () => Promise.reject(new Error("no")) })).toBe("manual");
  });
});
