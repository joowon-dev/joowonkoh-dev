"use client";

import { useEffect, useRef, useState } from "react";

import { CAPTION_FONT, CARD_H, CARD_W, DEFAULT_CAPTION, drawCard, loadPhoto } from "./draw";

const FILE_NAME = "my-tree.png";

export default function MyTree() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blobRef = useRef<Blob | null>(null);
  const [photo, setPhoto] = useState<HTMLCanvasElement | null>(null);
  const [caption, setCaption] = useState(DEFAULT_CAPTION);
  const [error, setError] = useState("");
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    document.fonts.load(`700 84px ${CAPTION_FONT}`).finally(() => setFontReady(true));
  }, []);

  // 그리고, 보내기 버튼이 기다리지 않게 PNG 도 미리 만들어 둔다.
  // (iOS 는 누른 뒤 오래 기다리면 공유 창을 막는다.)
  useEffect(() => {
    const cv = canvasRef.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    drawCard(ctx, photo, caption);
    blobRef.current = null;
    cv.toBlob((b) => {
      blobRef.current = b;
    }, "image/png");
  }, [photo, caption, fontReady]);

  async function pick(file: File | undefined) {
    if (!file) return;
    setError("");
    try {
      setPhoto(await loadPhoto(file));
    } catch {
      setError("이 사진은 열 수 없어요. 다른 사진(JPG·PNG)으로 골라 주세요.");
    }
  }

  function download(blob: Blob) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = FILE_NAME;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  async function send() {
    const blob = blobRef.current;
    if (!blob) return;
    const file = new File([blob], FILE_NAME, { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
      } catch (e) {
        if ((e as Error).name !== "AbortError") download(blob);
      }
      return;
    }
    download(blob);
  }

  function save() {
    if (blobRef.current) download(blobRef.current);
  }

  return (
    <div className="mx-auto flex max-w-[480px] flex-col gap-5 px-4 pb-16 pt-6">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Gaegu:wght@700&display=swap"
        precedence="default"
      />
      <header className="text-center">
        <h1 className="text-[28px] font-bold text-[#fff6e0]">내 크리스마스 트리</h1>
        <p className="mt-2 text-[15px] text-[#fff6e0]/70 break-keep">
          사진 한 장을 고르면 트리가 돼요. 카톡으로 바로 보내 보세요.
        </p>
      </header>

      <canvas
        ref={canvasRef}
        width={CARD_W}
        height={CARD_H}
        className="w-full rounded-[18px] shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
        aria-label="사진으로 꾸민 크리스마스 트리 미리보기"
      />

      <label className="cursor-pointer rounded-[14px] bg-[#fff6e0] py-3.5 text-center text-[16px] font-semibold text-[#0a1630] transition active:scale-[0.98]">
        {photo ? "사진 바꾸기" : "📷 사진 고르기"}
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            void pick(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </label>
      {error && <p className="text-center text-[14px] text-[#ff9b9b]">{error}</p>}

      <label className="flex flex-col gap-1.5 text-[14px] text-[#fff6e0]/70">
        트리 아래 문구
        <input
          value={caption}
          maxLength={24}
          onChange={(e) => setCaption(e.target.value)}
          placeholder={DEFAULT_CAPTION}
          className="rounded-[12px] bg-white/10 px-4 py-3 text-[16px] text-[#fff6e0] outline-none focus:bg-white/15"
        />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={send}
          disabled={!photo}
          className="rounded-[14px] bg-[#c8283c] py-3.5 text-[16px] font-semibold text-white transition active:scale-[0.98] disabled:opacity-40"
        >
          보내기
        </button>
        <button
          type="button"
          onClick={save}
          disabled={!photo}
          className="rounded-[14px] bg-white/10 py-3.5 text-[16px] font-semibold text-[#fff6e0] transition active:scale-[0.98] disabled:opacity-40"
        >
          저장하기
        </button>
      </div>
      <p className="text-center text-[12px] text-[#fff6e0]/45">사진은 이 기기 안에서만 그려지고 어디에도 올라가지 않아요.</p>
    </div>
  );
}
