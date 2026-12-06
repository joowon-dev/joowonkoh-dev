import type { ImageSegmenter } from "@mediapipe/tasks-vision";

import { maskBounds, refineAlpha } from "./mask";

/**
 * 사진에서 사람만 오려 낸다 — 전부 이 기기 안에서. 원본 사진은 어디에도 안 올라간다.
 * 결과는 흰 테두리를 두른 스티커 같은 그림(webp, 안 되는 브라우저는 png), 100KB 이하.
 *
 * 인물 분리 모델(250KB)은 구글이 올려 둔 것을 받는다. wasm 런타임은 빌드 때 복사한 /mediapipe.
 */
const MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite";

const WORK_MAX = 1024;
const OUT_MAX_H = 520;
const MAX_BYTES = 100_000;

export type CutoutError = "decode" | "model" | "no-person";

let segmenterP: Promise<ImageSegmenter> | null = null;

function getSegmenter(): Promise<ImageSegmenter> {
  segmenterP ??= (async () => {
    const { ImageSegmenter: IS, FilesetResolver } = await import("@mediapipe/tasks-vision");
    const fileset = await FilesetResolver.forVisionTasks("/mediapipe");
    return IS.createFromOptions(fileset, {
      baseOptions: { modelAssetPath: MODEL_URL },
      runningMode: "IMAGE",
      outputConfidenceMasks: true,
      outputCategoryMask: false,
    });
  })().catch((e) => {
    segmenterP = null;
    throw e;
  });
  return segmenterP;
}

function fail(code: CutoutError): never {
  throw new Error(code);
}

function loadScaled(file: File): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const k = Math.min(1, WORK_MAX / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.naturalWidth * k));
      c.height = Math.max(1, Math.round(img.naturalHeight * k));
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      resolve(c);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("decode"));
    };
    img.src = url;
  });
}

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

function toBlob(c: HTMLCanvasElement, type: string, q?: number): Promise<Blob | null> {
  return new Promise((r) => c.toBlob(r, type, q));
}

/** 마스크 크기가 그림과 다를 수 있어서 그림 좌표로 다시 맞춘다. */
function maskAt(mask: Float32Array, mw: number, mh: number, w: number, h: number): Float32Array {
  if (mw === w && mh === h) return mask;
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const my = Math.min(mh - 1, Math.floor((y * mh) / h));
    for (let x = 0; x < w; x++) out[y * w + x] = mask[my * mw + Math.min(mw - 1, Math.floor((x * mw) / w))];
  }
  return out;
}

export async function cutoutPerson(file: File): Promise<Blob> {
  const src = await loadScaled(file).catch(() => fail("decode"));
  const segmenter = await getSegmenter().catch(() => fail("model"));

  const { width: w, height: h } = src;
  const result = segmenter.segment(src);
  const m = result.confidenceMasks?.[0];
  if (!m) {
    result.close();
    fail("model");
  }
  const seg = maskAt(m.getAsFloat32Array(), m.width, m.height, w, h);
  result.close();

  // 모델 마스크를 그림 색으로 다듬는다 — 배경이 한 색인 캐릭터 그림은 바깥부터 메워 지우고, 떨어진 얼룩은 버린다.
  const sctx = src.getContext("2d")!;
  const data = sctx.getImageData(0, 0, w, h);
  const alpha = refineAlpha(seg, data.data, w, h);
  const box = maskBounds(alpha, w, h);
  if (!box) fail("no-person");
  for (let i = 0; i < w * h; i++) data.data[i * 4 + 3] = Math.round(alpha[i] * 255);
  sctx.putImageData(data, 0, 0);

  // 높이 OUT_MAX_H 에 맞춰 자르고 줄인다. 테두리 자리만큼 둘레를 남긴다.
  const k = Math.min(1, OUT_MAX_H / box.h);
  const stroke = Math.max(3, Math.round(6 * k * (box.h / 400)));
  const pw = box.w * k;
  const ph = box.h * k;
  const person = canvas(pw, ph);
  person.getContext("2d")!.drawImage(src, box.x, box.y, box.w, box.h, 0, 0, person.width, person.height);

  const white = canvas(person.width, person.height);
  const wctx = white.getContext("2d")!;
  wctx.drawImage(person, 0, 0);
  wctx.globalCompositeOperation = "source-in";
  wctx.fillStyle = "#fff";
  wctx.fillRect(0, 0, white.width, white.height);

  let out = canvas(person.width + stroke * 2, person.height + stroke * 2);
  const octx = out.getContext("2d")!;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    octx.drawImage(white, stroke + Math.cos(a) * stroke, stroke + Math.sin(a) * stroke);
  }
  octx.drawImage(person, stroke, stroke);

  // 100KB 안으로. webp 를 못 만드는 브라우저(png 로 돌려줌)는 크기를 줄여 맞춘다.
  for (let tries = 0; tries < 8; tries++) {
    for (const q of [0.85, 0.7, 0.55]) {
      const b = await toBlob(out, "image/webp", q);
      if (!b) break;
      if (b.size <= MAX_BYTES) return b;
      if (b.type !== "image/webp") break;
    }
    const smaller = canvas(out.width * 0.8, out.height * 0.8);
    smaller.getContext("2d")!.drawImage(out, 0, 0, smaller.width, smaller.height);
    out = smaller;
  }
  fail("decode");
}
