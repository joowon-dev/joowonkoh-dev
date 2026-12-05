"use client";

import { useEffect, useState } from "react";

import { getTree, type Tree } from "./db";
import Stage from "./Stage";

type State = { kind: "loading" } | { kind: "missing" } | { kind: "error" } | { kind: "ok"; tree: Tree };

export default function Viewer({ id }: { id: string }) {
  const [state, setState] = useState<State>({ kind: "loading" });
  const [playKey, setPlayKey] = useState(0);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let live = true;
    getTree(id).then(
      (tree) => live && setState(tree ? { kind: "ok", tree } : { kind: "missing" }),
      () => live && setState({ kind: "error" }),
    );
    return () => {
      live = false;
    };
  }, [id, retry]);

  return (
    <div className="relative h-dvh overflow-hidden">
      {state.kind === "ok" ? (
        <>
          <Stage
            src={state.tree.img}
            name={state.tree.name}
            msg={state.tree.msg}
            playKey={playKey}
            insetTop={44}
            insetBottom={88}
            onError={() => setState({ kind: "missing" })}
          />
          <p className="pointer-events-none absolute inset-x-0 top-[max(12px,env(safe-area-inset-top))] text-center text-[15px] text-[#fff4e2]/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.4)]">
            {state.tree.name ? `${state.tree.name}님이 보낸 ` : ""}크리스마스 트리 🎄
          </p>
          <div className="absolute inset-x-0 bottom-0 mx-auto grid max-w-[440px] grid-cols-2 gap-2 px-4 pb-[max(16px,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => setPlayKey((k) => k + 1)}
              className="rounded-[14px] bg-black/30 py-3.5 text-[15px] font-semibold text-[#fff4e2] backdrop-blur-sm"
            >
              ↻ 다시 보기
            </button>
            <a href="/playground/my-tree" className="rounded-[14px] bg-[#fff4e2] py-3.5 text-center text-[15px] font-semibold text-[#5a1018]">
              나도 만들기
            </a>
          </div>
        </>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center text-[#fff4e2]">
          {state.kind === "loading" && <p className="text-[16px]">트리 가져오는 중…</p>}
          {state.kind === "missing" && (
            <>
              <p className="text-[18px] font-semibold">트리를 찾을 수 없어요</p>
              <p className="text-[14px] text-[#fff4e2]/70 break-keep">링크가 잘못됐거나, 보관 기간(2027년 1월 31일)이 지났어요.</p>
            </>
          )}
          {state.kind === "error" && (
            <>
              <p className="text-[18px] font-semibold">트리를 못 불러왔어요</p>
              <button
                type="button"
                onClick={() => {
                  setState({ kind: "loading" });
                  setRetry((r) => r + 1);
                }}
                className="rounded-[12px] bg-white/15 px-5 py-2.5 text-[15px]"
              >
                다시 시도
              </button>
            </>
          )}
          {state.kind !== "loading" && (
            <a href="/playground/my-tree" className="rounded-[14px] bg-[#fff4e2] px-6 py-3 text-[15px] font-semibold text-[#5a1018]">
              나도 만들기
            </a>
          )}
        </div>
      )}
    </div>
  );
}
