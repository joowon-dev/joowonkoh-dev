"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { LATEST, RELEASES } from "./releases";

/**
 * 받기. 온 사람의 OS 탭을 먼저 열어 주고, 직접 누른 선택이 그다음부터 이긴다
 * (바탕화면 큐피트 페이지의 Download 와 같은 동작). 첫 화면의 「윈도우에서 받기」는
 * `#windows` 로 와서 윈도우 탭을 연다.
 */

type Platform = "mac" | "windows";

let detectedCache: Platform | null = null;
function detectPlatform(): Platform {
  if (detectedCache === null) {
    const hint = `${navigator.userAgent} ${navigator.platform ?? ""}`;
    detectedCache = /Win/i.test(hint) && !/Mac|iPhone|iPad|iPod/i.test(hint) ? "windows" : "mac";
  }
  return detectedCache;
}
const subscribeNever = () => () => {};

export function useDetectedPlatform() {
  return useSyncExternalStore(subscribeNever, detectPlatform, () => "mac" as Platform);
}

type Step = { title: string; body: string; link?: { href: string; label: string; note: string; external?: boolean } };

const MAC_STEPS: Step[] = [
  {
    title: "dmg를 열고 Applications로 끌어 넣어요",
    body: "창이 하나 뜨고 Applications 폴더가 옆에 서 있어요. Desktop Claw를 그 위로 끌어 놓으면 끝이에요. 애플 공증을 받은 앱이라 경고 없이 열려요. 권한은 하나도 필요 없어요.",
  },
  {
    title: "켜면 바닥에 인형 여섯이 떨어져요",
    body: "곰·토끼·고양이·개구리·펭귄·유령이 화면 아래에 쌓이고, 오른쪽에 꺼내는 곳이 서요. 클릭은 전부 밑의 앱으로 통과해서 일하는 데 방해되지 않아요. Dock에는 없고 메뉴 막대에 집게 아이콘이 생겨요.",
  },
  {
    title: "⌥⇧C 로 놀기, ← → 로 옮기고 ↓ 로 뽑기",
    body: "방향키는 노는 동안에만 집게가 가져가요. 놀지 않을 때는 문서나 엑셀에서 방향키가 그대로예요. 15초 동안 아무것도 안 하면 놀기가 저절로 꺼져요. ⌥⇧H 를 누르면 기계가 통째로 숨어요.",
  },
  {
    title: "내 캐릭터 그림을 넣어요",
    body: "메뉴 막대 아이콘 → 「인형 넣기…」에서 그림을 고르거나 카드에 끌어다 놓으면 배경을 지워 인형으로 만들어요. 잘 안 지워졌으면 「단색 배경」, 지우개, 되살리기 붓으로 다듬으면 돼요. 그림은 이 컴퓨터에만 저장돼요.",
  },
];

const WIN_STEPS: Step[] = [
  {
    title: "설치 파일을 받아서 실행해요",
    body: "서명이 없어서 SmartScreen이 한 번 막아요. 「추가 정보」 → 「실행」을 누르면 돼요. 앱이 쓰는 .NET 런타임이 없는 PC면 설치 파일이 알아서 받아 깔아요(약 60MB, 그때 관리자 확인이 한 번 떠요).",
    link: {
      href: LATEST.windows.href,
      label: "바탕화면 인형뽑기 설치 파일",
      note: `${LATEST.version} · ${LATEST.windows.size} · Windows 10 1809 이상 · 64비트`,
    },
  },
  {
    title: "Alt+Shift+C 로 놀기, ← → 로 옮기고 ↓ 로 뽑기",
    body: "방향키는 노는 동안에만 집게가 가져가요. Alt+Shift+H 를 누르면 기계가 통째로 숨어요.",
  },
  {
    title: "알림 영역에서 집게 아이콘을 찾아요",
    body: "윈도우 11은 새 아이콘을 숨겨 둬요. 시계 옆 ^ 를 눌러 꺼내 두세요. 인형 넣기, 컬렉션, 인형 크기, 집게 세기가 여기 있어요. 아이콘을 왼쪽 클릭하면 컬렉션이 열려요.",
  },
  {
    title: "지울 때는 「설정 → 앱」이나 아이콘 메뉴에서",
    body: "「바탕화면 인형뽑기 제거…」를 누르면 앱과 넣은 인형 그림, 컬렉션이 지워져요.",
  },
];

export default function Download() {
  const detected = useDetectedPlatform();
  const [chosen, setChosen] = useState<Platform | null>(null);
  const platform = chosen ?? detected;

  // 첫 화면에서 「윈도우에서 받기」를 누르고 왔다.
  useEffect(() => {
    const read = () => {
      if (window.location.hash === "#windows") setChosen("windows");
      if (window.location.hash === "#mac") setChosen("mac");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  return (
    <div>
      <div role="tablist" aria-label="운영체제" className="inline-flex gap-1 rounded-[12px] bg-[#fff4d1] p-1">
        {(["mac", "windows"] as const).map((p) => (
          <button
            key={p}
            type="button"
            role="tab"
            aria-selected={platform === p}
            aria-controls={`cm-panel-${p}`}
            onClick={() => setChosen(p)}
            className={`rounded-[9px] px-5 py-2 text-[15px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd66b] ${
              platform === p ? "bg-white text-[#222] shadow-[0_2px_8px_-2px_rgba(34,34,34,0.3)]" : "text-[#222]/55 hover:text-[#222]"
            }`}
          >
            {p === "mac" ? "macOS" : "Windows"}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="cm-panel-mac" hidden={platform !== "mac"} className="mt-6">
        <a
          href={LATEST.mac.href}
          download
          className="group flex items-center justify-between gap-4 rounded-[18px] bg-[#222] px-6 py-5 text-[#fff] shadow-[0_18px_34px_-18px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd66b]"
        >
          <span>
            <span className="cm-display block text-[26px] leading-tight">맥에서 받기</span>
            <span className="mt-1 block text-[13px] text-[#fff]/70">
              {LATEST.version}, {LATEST.mac.size}. macOS 13 이상, Apple Silicon과 Intel 모두. 애플 공증.
            </span>
          </span>
          <span aria-hidden className="shrink-0 rounded-[9px] bg-white px-4 py-2 text-[15px] font-semibold text-[#222]">
            dmg
          </span>
        </a>
        <Steps steps={MAC_STEPS} />
      </div>

      <div role="tabpanel" id="cm-panel-windows" hidden={platform !== "windows"} className="mt-6">
        <Steps steps={WIN_STEPS} />
        <p className="mt-6 text-[13px] leading-relaxed text-[#222]/60">
          윈도우판은 아직 실제 PC에서 충분히 써 보지 못한 베타예요. 이상하면 알려 주세요. 설치 없이 폴더째 쓰고 싶으면{" "}
          <a href={LATEST.windowsZip.href} download className="font-semibold text-[#222] underline underline-offset-4">
            압축본({LATEST.windowsZip.size})
          </a>
          을 받아도 돼요. 대신 자동 업데이트는 설치본만 돼요.
        </p>
      </div>

      <History />
    </div>
  );
}

function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="mt-6 space-y-5">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#222] text-[15px] text-[#fff]">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[16px] font-semibold text-[#222]">{s.title}</p>
            <p className="mt-1 text-[14px] leading-relaxed text-[#222]/70 break-keep">{s.body}</p>
            {s.link && (
              <a
                href={s.link.href}
                {...(s.link.external ? { target: "_blank", rel: "noreferrer noopener" } : { download: true })}
                className="mt-3 flex items-center justify-between gap-3 rounded-[18px] bg-white px-4 py-3 shadow-[0_0_0_1px_rgba(34,34,34,0.12)] transition hover:shadow-[0_0_0_2px_#ffd66b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd66b]"
              >
                <span>
                  <span className="block text-[14px] font-semibold text-[#222]">{s.link.label}</span>
                  <span className="mt-0.5 block text-[12px] text-[#222]/55">{s.link.note}</span>
                </span>
                <span className="shrink-0 rounded-[8px] bg-[#222] px-3 py-1.5 text-[12px] font-semibold text-[#fff]">
                  받기
                </span>
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** 지난 버전. 기본은 접어 둔다 — 대부분은 최신만 받으면 된다. */
function History() {
  return (
    <details className="group mt-10 rounded-[20px] bg-white shadow-[0_0_0_1px_rgba(34,34,34,0.1)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
        <span className="text-[15px] font-semibold text-[#222]">달라진 것 보기</span>
        <span aria-hidden className="text-[#222]/50 transition group-open:rotate-180">▾</span>
      </summary>
      <ul className="border-t border-[#222]/10">
        {RELEASES.map((r) => (
          <li key={r.version} className="px-5 py-4">
            <p className="text-[15px] font-semibold text-[#222]">
              {r.version}{" "}
              <time dateTime={r.date} className="ml-1 text-[13px] font-normal text-[#222]/55">
                {r.date}
              </time>
            </p>
            <ul className="mt-2 space-y-1.5">
              {r.notes.map((n) => (
                <li key={n} className="text-[14px] leading-relaxed text-[#222]/70 break-keep">
                  {n}
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2 text-[13px]">
              <a href={r.mac.href} download className="rounded-[8px] bg-[#fff4d1] px-3 py-1.5 font-semibold text-[#222]">
                macOS {r.mac.size}
              </a>
              <a href={r.windows.href} download className="rounded-[8px] bg-[#fff4d1] px-3 py-1.5 font-semibold text-[#222]">
                Windows {r.windows.size}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </details>
  );
}
