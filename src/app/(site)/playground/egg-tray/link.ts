import { type Birth, ageAt, parseBirth } from "./egg";

export const BASE = "https://joowonkoh.com/playground/egg-tray";
export const NAME_MAX = 10;
export const AGE_MAX = 120;
const YEAR = 365.2425 * 86_400_000;

/**
 * 공유 링크에 싣는 것.
 *  - 새 링크: 나이(a) + 링크를 만든 때(t, 초를 36진수로). 연 사람은 그 뒤로 늙은 만큼 더 찬 판을 본다.
 *  - 옛 링크: 생일(b)·이름(n)·보낸 사람(f) — 이미 보낸 링크가 깨지지 않게 그대로 읽는다.
 */
export type Target = { name: string; from: string; query: string } & (
  | { kind: "birth"; birth: Birth }
  | { kind: "age"; age: number; at: number }
);

const clean = (s: string | null | undefined) => (s ?? "").replace(/\s+/g, " ").trim().slice(0, NAME_MAX);

/** 입력한 나이 → 정수 1~120, 아니면 null */
export function parseAge(s: string | null | undefined): number | null {
  if (!/^\s*\d{1,3}\s*$/.test(s ?? "")) return null;
  const n = Number(s);
  return n >= 1 && n <= AGE_MAX ? n : null;
}

export function readTarget(p: { get(k: string): string | null; toString(): string }, now = Date.now()): Target | null {
  const name = clean(p.get("n"));
  const from = clean(p.get("f"));
  const query = p.toString();
  const birth = parseBirth(p.get("b"), now);
  if (birth) return { kind: "birth", birth, name, from, query };
  const age = parseAge(p.get("a"));
  if (age === null) return null;
  const sec = parseInt(p.get("t") ?? "", 36);
  // 미래 시각·이상한 값이면 지금 만든 것으로 본다
  const at = Number.isFinite(sec) && sec * 1000 <= now ? sec * 1000 : now;
  return { kind: "age", age, at, name, from, query };
}

/** 지금 이 순간의 나이(소수) */
export const ageOf = (t: Target, now: number) =>
  t.kind === "birth" ? ageAt(t.birth, now) : t.age + Math.max(0, now - t.at) / YEAR;

/** 나이만으로 새 링크 */
export const ageQuery = (age: number, now = Date.now()) => `a=${age}&t=${Math.floor(now / 1000).toString(36)}`;

export const urlOf = (query: string) => `${BASE}?${query}`;
