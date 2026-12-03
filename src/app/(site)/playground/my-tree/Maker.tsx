"use client";

import { useEffect, useState } from "react";

import { cutoutPerson, type CutoutError } from "./cutout";
import { createTree } from "./db";
import Stage from "./Stage";

type Phase = "pick" | "cutting" | "ready" | "saving" | "done";

const CUT_ERRORS: Record<CutoutError, string> = {
  decode: "이 사진은 열 수 없어요. 다른 사진(JPG·PNG)으로 골라 주세요.",
  model: "사람을 찾는 도구를 못 불러왔어요. 인터넷을 확인하고 다시 골라 주세요.",
  "no-person": "사진에서 사람을 못 찾았어요. 몸이 잘 보이는 사진으로 골라 주세요.",
};

export default function Maker() {
  const [phase, setPhase] = useState<Phase>("pick");
  const [blob, setBlob] = useState<Blob | null>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [playKey, setPlayKey] = useState(0);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    return () => {
      if (src) URL.revokeObjectURL(src);
    };
  }, [src]);

  async function pick(file: File | undefined) {
    if (!file) return;
    setError("");
    setPhase("cutting");
    try {
      const b = await cutoutPerson(file);
      setBlob(b);
      setSrc(URL.createObjectURL(b));
      setLink("");
      setPhase("ready");
      setPlayKey((k) => k + 1);
    } catch (e) {
      const code = (e as Error).message as CutoutError;
      setError(CUT_ERRORS[code] ?? CUT_ERRORS.decode);
      setPhase(blob ? "ready" : "pick");
    }
  }

  async function makeLink() {
    if (!blob) return;
    setError("");
    setPhase("saving");
    try {
      const id = await createTree(blob, name, msg);
      setLink(`${location.origin}/playground/my-tree?t=${id}`);
      setPhase("done");
    } catch (e) {
      const code = (e as Error).message;
      setError(
        code === "limit"
          ? "잠깐 너무 많이 만들었어요. 한 시간 뒤에 다시 해 주세요."
          : code === "full"
            ? "오늘은 트리가 너무 많이 만들어졌어요. 내일 다시 해 주세요."
            : "링크를 못 만들었어요. 인터넷을 확인하고 다시 눌러 주세요.",
      );
      setPhase("ready");
    }
  }

  async function share() {
    const data = { title: "🎄 크리스마스 트리가 도착했어요", text: "🎄 크리스마스 트리가 도착했어요", url: link };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    await copy();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("복사를 못 했어요. 위 링크를 길게 눌러 복사해 주세요.");
    }
  }

  const busy = phase === "cutting" || phase === "saving";
  const btn = "rounded-[14px] py-3.5 text-[16px] font-semibold transition active:scale-[0.98] disabled:opacity-50";

  return (
    <div className="relative h-dvh overflow-hidden">
      <Stage src={src} name={name} msg={msg} playKey={playKey} insetTop={24} insetBottom={104} />

      {phase === "cutting" && (
        <div className="absolute inset-0 grid place-items-center bg-black/40 text-[17px] font-semibold text-white">
          사람만 오려 내는 중…
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[440px] flex-col gap-2 px-4 pb-[max(16px,env(safe-area-inset-bottom))]">
        {error && !sheet && (
          <p className="rounded-[10px] bg-black/40 px-3 py-2 text-center text-[14px] text-[#ffd0d0]">{error}</p>
        )}
        <div className={src ? "grid grid-cols-[1fr_1.4fr] gap-2" : "grid"}>
          <label className={`${btn} cursor-pointer bg-[#fff4e2] text-center text-[#5a1018] ${busy ? "pointer-events-none opacity-50" : ""}`}>
            {src ? "사진 바꾸기" : "📷 사진 고르기"}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={busy}
              onChange={(e) => {
                void pick(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
          {src && (
            <button type="button" onClick={() => setSheet(true)} disabled={busy} className={`${btn} bg-[#1f7a4a] text-white`}>
              🎁 보내기
            </button>
          )}
        </div>
      </div>

      {sheet && (
        <div className="absolute inset-0 flex items-end bg-black/35" onClick={() => setSheet(false)}>
          <div
            className="mx-auto flex w-full max-w-[480px] flex-col gap-3 rounded-t-[22px] bg-[#5a0f18] px-4 pb-[max(18px,env(safe-area-inset-bottom))] pt-4 shadow-[0_-10px_30px_rgba(0,0,0,0.4)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <p className="text-[16px] font-semibold text-[#fff4e2]">한마디 남기기</p>
              <button type="button" onClick={() => setSheet(false)} aria-label="닫기" className="px-2 text-[22px] leading-none text-[#fff4e2]/70">
                ×
              </button>
            </div>
            <input
              value={name}
              maxLength={12}
              onChange={(e) => {
                setName(e.target.value);
                setLink("");
              }}
              placeholder="보내는 사람 (선택)"
              aria-label="보내는 사람"
              className="rounded-[12px] bg-white/12 px-4 py-3 text-[16px] text-[#fff4e2] outline-none placeholder:text-[#fff4e2]/40 focus:bg-white/18"
            />
            <textarea
              value={msg}
              maxLength={80}
              rows={2}
              onChange={(e) => {
                // 줄바꿈은 세 번까지 — 카드가 네 줄 안에 들어가게
                setMsg(e.target.value.split("\n").slice(0, 4).join("\n"));
                setLink("");
              }}
              placeholder="메리 크리스마스! 올해도 고마웠어"
              aria-label="한마디"
              className="resize-none rounded-[12px] bg-white/12 px-4 py-3 text-[16px] text-[#fff4e2] outline-none placeholder:text-[#fff4e2]/40 focus:bg-white/18"
            />
            {!link ? (
              <button type="button" onClick={makeLink} disabled={busy} className={`${btn} bg-[#1f7a4a] text-white`}>
                {phase === "saving" ? "링크 만드는 중…" : "링크 만들기"}
              </button>
            ) : (
              <>
                <p className="break-all rounded-[10px] bg-black/20 px-3 py-2 text-center text-[13px] text-[#fff4e2]/85 select-all">{link}</p>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={share} className={`${btn} bg-[#fff4e2] text-[#5a1018]`}>
                    보내기
                  </button>
                  <button type="button" onClick={copy} className={`${btn} bg-white/15 text-[#fff4e2]`}>
                    {copied ? "복사했어요 ✓" : "링크 복사"}
                  </button>
                </div>
              </>
            )}
            {error && <p className="text-center text-[14px] text-[#ffd0d0]">{error}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
