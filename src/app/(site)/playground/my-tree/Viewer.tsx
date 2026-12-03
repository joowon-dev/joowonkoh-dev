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
    <div className="mx-auto flex h-dvh max-w-[560px] flex-col items-center gap-3 px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-[max(10px,env(safe-area-inset-top))]">
      {state.kind === "ok" ? (
        <>
          <p className="shrink-0 text-center text-[15px] text-[#fff4e2]/80">
            {state.tree.name ? `${state.tree.name}님이 보낸 ` : ""}크리스마스 트리 🎄
          </p>
          <Stage
            src={state.tree.img}
            name={state.tree.name}
            msg={state.tree.msg}
            playKey={playKey}
            onError={() => setState({ kind: "missing" })}
            className="min-h-0 rounded-[18px] shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
            style={{ width: "min(100%, calc((100dvh - 132px) * 0.5625))" }}
          />
          <div className="grid w-full max-w-[420px] shrink-0 grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPlayKey((k) => k + 1)}
              className="rounded-[14px] bg-white/15 py-3.5 text-[15px] font-semibold text-[#fff4e2]"
            >
              ↻ 다시 보기
            </button>
            <a href="/playground/my-tree" className="rounded-[14px] bg-[#fff4e2] py-3.5 text-center text-[15px] font-semibold text-[#5a1018]">
              나도 만들기
            </a>
          </div>
        </>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center text-[#fff4e2]">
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
