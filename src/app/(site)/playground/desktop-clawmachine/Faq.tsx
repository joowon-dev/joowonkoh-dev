"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

/** 자주 묻는 것. 접어 두고 누른 하나만 연다 — 펼쳐 놓으면 페이지가 설명서가 된다. */

const FAQ = [
  {
    q: "회사에서 해도 들키지 않나요?",
    a: "놀기를 켜기 전에는 기계가 바탕화면 바닥에 가만히 있고, 클릭은 전부 밑의 앱으로 통과해요. ⌥⇧H(윈도우는 Alt+Shift+H) 한 번이면 기계가 통째로 사라지고, 노는 중이었으면 놀기도 끝나요. 다시 누르면 그 자리에 돌아와요.",
  },
  {
    q: "방향키를 뺏어 가지 않나요?",
    a: "놀기를 켠 동안에만 ← → ↓ 와 스페이스, Esc 를 집게가 가져가요. 놀기를 끄면 바로 돌려줘서 문서나 엑셀에서 방향키가 그대로 움직여요. 15초 동안 아무것도 안 하면 놀기가 저절로 꺼져요.",
  },
  {
    q: "내가 넣은 그림은 어디로 가요?",
    a: "이 컴퓨터에만 저장돼요(맥은 ~/Library/Application Support/DesktopClaw, 윈도우는 %APPDATA%\\DesktopClaw). 서버도 계정도 없고, 어디에도 보내지 않아요. 배경 지우기도 컴퓨터 안에서 해요 — 맥 14 이상은 macOS의 기능으로, 윈도우와 맥 13은 앱에 담은 작은 모델로요.",
  },
  {
    q: "배경이 잘 안 지워졌어요.",
    a: "인형 넣기 카드에서 「단색 배경」을 누르면 가장자리 색을 기준으로 다시 지워요(흰 바탕이나 단색 바탕 그림에 좋아요). 남은 부분은 지우개로, 지워진 부분은 되살리기 붓으로 다듬으면 돼요. 이미 배경이 투명한 PNG는 그대로 써요.",
  },
  {
    q: "너무 안 잡혀요.",
    a: "기본은 「진짜 기계처럼」이라 잘 노려도 셋에 하나쯤 잡혀요. 옮기다 빠지기도 하고요. 메뉴의 「집게 세기 → 후하게」로 바꾸면 열에 아홉은 잡혀요.",
  },
  {
    q: "인형을 몇 개까지 넣을 수 있어요?",
    a: "기계 안에는 40개까지예요. 뽑은 인형은 컬렉션으로 가고, 컬렉션에서 「다시 넣기」를 누르면 기계로 돌아가요. 기본 인형을 버렸다면 메뉴의 「기본 인형 다시 넣기」로 되살릴 수 있어요.",
  },
  {
    q: "컴퓨터가 느려지지 않나요?",
    a: "인형이 다 가라앉으면 그리기를 멈춰서, 가만히 있을 때는 컴퓨터를 거의 안 써요. 집게를 움직일 때만 잠깐 그려요.",
  },
  {
    q: "지우려면요?",
    a: "메뉴의 「바탕화면 인형뽑기 제거…」를 누르면 앱과 넣은 인형 그림, 컬렉션, 설정을 지워요. 되돌릴 수 없어요.",
  },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Faq() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_0_0_1px_rgba(34,34,34,0.1)]">
      {FAQ.map((item, i) => {
        const isOpen = open === item.q;
        return (
          <div key={item.q} className={i > 0 ? "border-t border-[#222]/8" : ""}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : item.q)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#ffd66b]"
            >
              <span className="text-[16px] font-semibold text-[#222]">{item.q}</span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="shrink-0 text-[22px] leading-none text-[#222]"
                aria-hidden
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[60ch] px-5 pb-5 text-[15px] leading-[1.75] text-[#222]/72 break-keep">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
