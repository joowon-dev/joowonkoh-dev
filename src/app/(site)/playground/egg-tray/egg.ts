/**
 * 계란 한판 = 30개 = 30살. 나이를 계란으로 센다.
 * 시간은 모두 한국 시간(KST) 자정 기준 — 생일 0시에 계란이 하나 찬다.
 */

export const TRAY = 30;
const KST = 9 * 3600_000;
const DAY = 86_400_000;

export type Birth = { y: number; m: number; d: number };

/** 한국 시간 y-m-d 0시의 순간(ms). 2월 29일생은 평년에 3월 1일로 넘어간다(Date.UTC 가 알아서 굴린다). */
const kstMidnight = (y: number, m: number, d: number) => Date.UTC(y, m - 1, d) - KST;

/** "19960505" 또는 "1996-05-05" → 생일. 없는 날짜·1900년 전·미래는 null. */
export function parseBirth(s: string | null | undefined, now = Date.now()): Birth | null {
  const m = /^(\d{4})-?(\d{2})-?(\d{2})$/.exec((s ?? "").trim());
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = new Date(Date.UTC(y, mo - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) return null;
  if (y < 1900 || kstMidnight(y, mo, d) > now) return null;
  return { y, m: mo, d };
}

export const formatBirth = (b: Birth) => `${b.y}${String(b.m).padStart(2, "0")}${String(b.d).padStart(2, "0")}`;

/** 그 해의 생일 0시 */
const birthdayIn = (b: Birth, y: number) => kstMidnight(y, b.m, b.d);

/** 만 나이를 소수로. 29.5 = 스물아홉 번째 생일과 서른 번째 생일 사이 한가운데. */
export function ageAt(b: Birth, now: number): number {
  let y = new Date(now + KST).getUTCFullYear();
  let last = birthdayIn(b, y);
  if (last > now) last = birthdayIn(b, --y);
  const next = birthdayIn(b, y + 1);
  return y - b.y + (now - last) / (next - last);
}

/** 세는 나이(한국 나이) */
export const koreanAge = (b: Birth, now: number) => new Date(now + KST).getUTCFullYear() - b.y + 1;

/** 만 n살이 되는 순간 */
export const turns = (b: Birth, n: number) => birthdayIn(b, b.y + n);

/** 계란 상태 — 나이가 들수록 익는다. */
const STAGES: { from: number; name: string; note: string }[] = [
  { from: 0, name: "날계란", note: "아직 깨지면 큰일 나는 시기" },
  { from: 10, name: "반숙", note: "겉은 단단, 속은 말랑" },
  { from: 20, name: "완숙", note: "노른자까지 다 익음" },
  { from: 27, name: "삶은 지 좀 된 계란", note: "냉장고 안쪽에서 발견됨" },
  { from: 30, name: "맥반석 계란", note: "찜질방에서 식혜랑 같이 나옴" },
  { from: 35, name: "훈제란", note: "향이 깊어짐. 칭찬 아님" },
  { from: 40, name: "구운 계란", note: "껍질이 아주 단단해짐" },
  { from: 50, name: "피단", note: "숙성의 경지. 색이 변함" },
];
export const stageFor = (age: number) => STAGES.findLast((s) => age >= s.from) ?? STAGES[0];

/** 한판 시세(대충). 1살 = 계란 1알 값. */
export const TRAY_PRICE = 7000;
export const wonFor = (age: number) => Math.floor((age * TRAY_PRICE) / TRAY);

/** 계란 하나하나(= 한 해)에 붙는 말. 없는 칸은 기본 말. */
const EGG_LINES: Record<number, string> = {
  1: "돌잡이. 인생 최고점",
  2: "걷기 시작. 아직 무릎 멀쩡",
  5: "유치원. 낮잠이 의무였던 시절",
  8: "초등학생. 계란 프라이에 감동하던 때",
  10: "두 자릿수 진입. 첫 번째 꺾임",
  13: "중학생. 노른자처럼 노랬던 머리",
  14: "중2. 흑역사 생산 최고치",
  17: "고3 직전. 삶아지기 시작",
  19: "고3. 완전히 삶아짐",
  20: "스무 살. 기억이 잘 안 남",
  23: "아직 어리다는 말 마지막으로 들음",
  24: "취준. 껍질 금 가는 소리",
  25: "반오십. 사분의 일 지점 아님 주의",
  26: "첫 연봉 협상. 계란으로 바위 치기",
  27: "「꺾였다」는 말 처음 들음",
  28: "숙취가 이틀 감",
  29: "마지막 20대 계란. 소중히",
  30: "한판 완성. 축하… 해야 하나?",
};
export function eggLine(n: number): string {
  const k = ((n - 1) % TRAY) + 1;
  if (n > TRAY) return `${Math.floor((n - 1) / TRAY) + 1}판째 ${k}번째 계란. 이제 세는 것도 지침`;
  return EGG_LINES[k] ?? `${k}번째 계란. 무난하게 지나감`;
}

/** 머리말 — 나이대별로 긁는다. */
export function headline(age: number): string {
  if (age < 15) return "반판도 안 됨. 귀여운 메추리알";
  if (age < 20) return "반판 넘음. 아직 계란판이 넓어 보임";
  if (age < 25) return "3분의 2 지점. 슬슬 판이 차 보임";
  if (age < 29) return "곧 한판. 마음의 준비를 하세요";
  if (age < 30) return "한판 직전. 계란 딱 하나 남았습니다";
  if (age < 31) return "계란 한판 완성. 이제 빼도 박도 못 함";
  if (age < 40) return "한판 다 차고 두 번째 판 들어감";
  return "계란판이 쌓이고 있습니다";
}

/** ms → 「123일 04:05:06」 */
export function dhms(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.toLocaleString("ko-KR")}일 ${p(Math.floor((s % 86400) / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
}

/** 만 나이의 「n살 m일」 */
export function yearsDays(b: Birth, now: number): { years: number; days: number } {
  const years = Math.floor(ageAt(b, now));
  return { years, days: Math.floor((now - turns(b, years)) / DAY) };
}
