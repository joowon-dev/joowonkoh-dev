import { type Birth, formatBirth, parseBirth } from "./egg";

export const BASE = "https://joowonkoh.com/playground/egg-tray";
export const NAME_MAX = 10;

/** 공유 링크에 싣는 것: 친구 이름(n), 생일(b), 보낸 사람(f). */
export type Target = { name: string; birth: Birth; from: string };

const clean = (s: string | null | undefined) => (s ?? "").replace(/\s+/g, " ").trim().slice(0, NAME_MAX);

export function readTarget(p: { get(k: string): string | null }, now = Date.now()): Target | null {
  const birth = parseBirth(p.get("b"), now);
  if (!birth) return null;
  return { name: clean(p.get("n")) || "친구", birth, from: clean(p.get("f")) };
}

export function targetQuery(t: { name: string; birth: Birth; from?: string }): string {
  const q = new URLSearchParams();
  const name = clean(t.name);
  if (name) q.set("n", name);
  q.set("b", formatBirth(t.birth));
  const from = clean(t.from);
  if (from) q.set("f", from);
  return q.toString();
}

export const targetUrl = (t: { name: string; birth: Birth; from?: string }) => `${BASE}?${targetQuery(t)}`;
