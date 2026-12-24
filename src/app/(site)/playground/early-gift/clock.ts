/** 퇴근 시각. 팀원 기기의 시간대와 상관없이 한국 시간으로 센다. */
export const LEAVE_AT = Date.parse("2026-12-24T14:00:00+09:00");
/** 이때부터는 「이미 쓴 퇴근권」 — 나중에 연 사람이 오늘 2시 퇴근으로 읽지 않게. */
export const EXPIRES_AT = Date.parse("2026-12-25T00:00:00+09:00");

export type Phase = "wait" | "go" | "past";

export function phaseAt(now: number): Phase {
  if (now >= EXPIRES_AT) return "past";
  return now >= LEAVE_AT ? "go" : "wait";
}

/** 남은 시간 「03:12:45」. 1초가 안 남아도 00:00:01 로 올려서, 0 이 되는 순간이 곧 퇴근이다. */
export function countdown(now: number): string {
  const s = Math.max(0, Math.ceil((LEAVE_AT - now) / 1000));
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(":");
}
