import { QUESTIONS } from "./questions";

/**
 * 질문 번호는 주소의 ?q= 에 둔다(1부터, 끝나면 done). 그래야 브라우저 뒤로가기가 이전 질문으로 간다.
 * 답은 화면 상태에만 있어서, 새로고침하면 답이 없으니 시작 화면으로 돌아간다.
 */
export type View = { kind: "intro" } | { kind: "q"; step: number } | { kind: "done" };

export function viewFor(q: string | null, picked: number): View {
  const n = QUESTIONS.length;
  if (q === "done") return picked >= n ? { kind: "done" } : { kind: "intro" };
  if (q === null || !/^\d+$/.test(q)) return { kind: "intro" };
  const step = Number(q) - 1;
  if (step < 0 || step >= n || picked < step) return { kind: "intro" };
  return { kind: "q", step };
}

/** step 자리 답만 바꾼다. 뒤 답은 남겨서 앞으로 다시 갈 때 고른 게 보이게. */
export function pick(picks: number[], step: number, choice: number): number[] {
  const next = picks.slice();
  next[step] = choice;
  return next;
}

export function nextQ(step: number): string {
  return step + 1 < QUESTIONS.length ? String(step + 2) : "done";
}
