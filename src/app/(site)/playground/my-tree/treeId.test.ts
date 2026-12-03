import { describe, expect, it } from "vitest";

import { blobToDataUrl, isTreeId } from "./treeId";

describe("isTreeId", () => {
  it("헷갈리는 글자(0 O 1 I L) 없는 10자만", () => {
    expect(isTreeId("ABCDEFGHJK")).toBe(true);
    expect(isTreeId("23456789MN")).toBe(true);
    expect(isTreeId("ABCDEFGHJ")).toBe(false);
    expect(isTreeId("ABCDEFGHJKM")).toBe(false);
    expect(isTreeId("ABCDEFGHJ0")).toBe(false);
    expect(isTreeId("abcdefghjk")).toBe(false);
    expect(isTreeId("<script>aa")).toBe(false);
  });
});

describe("blobToDataUrl", () => {
  it("webp·png 는 data URL 로", async () => {
    const url = await blobToDataUrl(new Blob([new Uint8Array([1, 2, 3])], { type: "image/webp" }));
    expect(url).toBe("data:image/webp;base64,AQID");
  });
  it("그림이 아니면 거절", async () => {
    await expect(blobToDataUrl(new Blob(["x"], { type: "text/html" }))).rejects.toThrow();
  });
});
