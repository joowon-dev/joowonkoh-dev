// 링크 id 검사와 그림 → data URL. DB 없이 테스트하려고 db.ts 에서 떼어 냈다.

const ID_RE = /^[2-9A-HJKMNP-Z]{10}$/;

export function isTreeId(s: string): boolean {
  return ID_RE.test(s);
}

export async function blobToDataUrl(blob: Blob): Promise<string> {
  if (blob.type !== "image/webp" && blob.type !== "image/png") throw new Error("not-image");
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return `data:${blob.type};base64,${btoa(bin)}`;
}
