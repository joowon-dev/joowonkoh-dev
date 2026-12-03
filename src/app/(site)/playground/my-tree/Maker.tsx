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

  return (
    <div className="mx-auto flex max-w-[440px] flex-col gap-4 px-4 pb-[max(40px,env(safe-area-inset-bottom))] pt-[max(12px,env(safe-area-inset-top))]">
      <a href="/playground" className="-mb-2 self-start text-[13px] text-[#fff4e2]/60">← 플레이그라운드</a>
      <header className="text-center">
        <h1 className="mt-tree-title text-[34px] leading-tight text-[#fff4e2]">내가 크리스마스 트리</h1>
        <p className="mt-1 text-[14px] text-[#fff4e2]/70 break-keep">
          사진 한 장이면 내가 여섯 명이 돼서 트리를 쌓아요. 링크로 보내 보세요.
        </p>
      </header>

      <div className="relative mx-auto" style={{ width: "min(100%, calc(72dvh * 0.5625))" }}>
        <Stage src={src} name={name} msg={msg} playKey={playKey} className="w-full rounded-[20px] shadow-[0_14px_40px_rgba(0,0,0,0.45)]" />
        {phase === "cutting" && (
          <div className="absolute inset-0 grid place-items-center rounded-[20px] bg-black/45 text-[16px] font-semibold text-white">
            사람만 오려 내는 중…
          </div>
        )}
      </div>

      {src && (
        <button
          type="button"
          onClick={() => setPlayKey((k) => k + 1)}
          className="self-center text-[14px] text-[#fff4e2]/75 underline underline-offset-4"
        >
          ↻ 처음부터 다시 보기
        </button>
      )}

      <label
        className={`rounded-[14px] bg-[#fff4e2] py-3.5 text-center text-[16px] font-semibold text-[#5a1018] transition active:scale-[0.98] ${busy ? "pointer-events-none opacity-50" : "cursor-pointer"}`}
      >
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
      {!src && <p className="-mt-2 text-center text-[12px] text-[#fff4e2]/55">전신이 나온 사진이 제일 잘 돼요. 두 팔을 머리 위로 모으면 더 트리 같아요!</p>}

      {src && (
        <>
          <label className="flex flex-col gap-1.5 text-[13px] text-[#fff4e2]/70">
            보내는 사람 (선택)
            <input
              value={name}
              maxLength={12}
              onChange={(e) => {
                setName(e.target.value);
                setLink("");
              }}
              placeholder="주원"
              className="rounded-[12px] bg-white/12 px-4 py-3 text-[16px] text-[#fff4e2] outline-none placeholder:text-[#fff4e2]/35 focus:bg-white/18"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] text-[#fff4e2]/70">
            한마디 ({[...msg].length}/80)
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
              className="resize-none rounded-[12px] bg-white/12 px-4 py-3 text-[16px] text-[#fff4e2] outline-none placeholder:text-[#fff4e2]/35 focus:bg-white/18"
            />
          </label>

          {!link ? (
            <button
              type="button"
              onClick={makeLink}
              disabled={busy}
              className="rounded-[14px] bg-[#1f7a4a] py-3.5 text-[16px] font-semibold text-white transition active:scale-[0.98] disabled:opacity-50"
            >
              {phase === "saving" ? "링크 만드는 중…" : "🎁 링크 만들기"}
            </button>
          ) : (
            <div className="flex flex-col gap-2 rounded-[16px] bg-white/10 p-3">
              <p className="break-all text-center text-[13px] text-[#fff4e2]/85 select-all">{link}</p>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={share} className="rounded-[12px] bg-[#fff4e2] py-3 text-[15px] font-semibold text-[#5a1018]">
                  보내기
                </button>
                <button type="button" onClick={copy} className="rounded-[12px] bg-white/15 py-3 text-[15px] font-semibold text-[#fff4e2]">
                  {copied ? "복사했어요 ✓" : "링크 복사"}
                </button>
              </div>
              <a href={link} target="_blank" rel="noreferrer" className="text-center text-[13px] text-[#fff4e2]/70 underline underline-offset-4">
                받는 사람 화면 열어 보기
              </a>
            </div>
          )}
        </>
      )}

      {error && <p className="text-center text-[14px] text-[#ffb3b3]">{error}</p>}
      <p className="text-center text-[11px] leading-relaxed text-[#fff4e2]/45 break-keep">
        원본 사진은 이 기기 밖으로 안 나가요. 링크를 만들면 오려 낸 사람 그림과 한마디만 저장되고, 2027년 1월 31일이 지나면 열리지 않아요.
      </p>
    </div>
  );
}
