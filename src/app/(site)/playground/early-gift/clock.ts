/** 휴가 날(12월 28일 월요일)의 시작과 끝. 팀원 기기의 시간대와 상관없이 한국 시간으로 본다. */
export const DAY_OFF = Date.parse("2026-12-28T00:00:00+09:00");
/** 이때부터는 「이미 쓴 휴가권」 — 나중에 연 사람이 또 쉬는 줄 알지 않게. */
export const EXPIRES_AT = Date.parse("2026-12-29T00:00:00+09:00");

export type Phase = "before" | "today" | "past";

export function phaseAt(now: number): Phase {
  if (now >= EXPIRES_AT) return "past";
  return now >= DAY_OFF ? "today" : "before";
}
