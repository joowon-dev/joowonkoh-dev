/**
 * 와이퍼 두 개의 자리와 움직임, 레버 단수에 따른 모터. 그리기와 떨어진 순수 계산이라 테스트한다.
 *
 * 각도는 화면 좌표(y 가 아래로) 기준이다. -π 는 왼쪽으로 누운 쉬는 자리,
 * -π/2 는 똑바로 위. 두 와이퍼 모두 대시보드 바로 밑에 축이 있어서 쉬는 동안엔 가려진다.
 */

export interface Wiper {
  /** 축 위치(CSS px) */
  px: number;
  py: number;
  /** 쉬는 각도 → 끝까지 올라간 각도 */
  a0: number;
  a1: number;
  /** 축에서 블레이드 끝까지 */
  len: number;
}

/**
 * 화면(w×h)과 대시보드 높이로 와이퍼 두 개를 놓는다.
 * 운전석 쪽은 왼쪽 위를, 조수석 쪽은 나머지를 한 번에 다 쓸도록 각도와 길이를 잡는다 —
 * 눈 그림이 남는 구석이 없어야 "평탄화" 가 된다.
 */
export function placeWipers(w: number, h: number, dashH: number): Wiper[] {
  const glassBottom = h - dashH;
  const py = glassBottom + 14;
  const reach = (px: number) => Math.hypot(Math.max(px, w - px), py) + 24;

  const p1 = w * 0.25;
  const p2 = w * 0.7;
  // 조수석 와이퍼는 유리 오른쪽 아래 모서리를 살짝 지나서까지 올라간다.
  const a1Right = Math.atan2(glassBottom - py - 2, w - p2) + 0.02;

  return [
    { px: p1, py, a0: -Math.PI, a1: -Math.PI / 2 + 0.55, len: reach(p1) },
    { px: p2, py, a0: -Math.PI, a1: Math.min(a1Right, -0.01), len: reach(p2) },
  ];
}

/** 한 번 왕복의 p(0~1) 시점 각도. 올라갔다 내려오고, 양 끝에서 부드럽게 멈춘다. */
export function wiperAngle(wiper: Wiper, p: number): number {
  const t = Math.min(1, Math.max(0, p));
  const s = (1 - Math.cos(2 * Math.PI * t)) / 2;
  return wiper.a0 + (wiper.a1 - wiper.a0) * s;
}

/** 이 와이퍼가 한 번 쓸 때 (x, y) 를 지나가나 */
export function sweeps(wiper: Wiper, x: number, y: number): boolean {
  const dx = x - wiper.px;
  const dy = y - wiper.py;
  if (Math.hypot(dx, dy) > wiper.len) return false;
  let a = Math.atan2(dy, dx);
  // 축 왼쪽 거의 수평인 점은 atan2 가 +π 로 줄 수 있다. 쉬는 각도(-π)와 같은 방향이다.
  if (a > Math.PI / 2) a -= 2 * Math.PI;
  return a >= wiper.a0 && a <= wiper.a1;
}

/* ───────────── 레버 단수와 모터 ───────────── */

/** 진짜 차처럼: 위로 올리면 MIST(한 번), 가운데 OFF, 내릴수록 INT·LO·HI */
export type Mode = "mist" | "off" | "int" | "lo" | "hi";

/** 단수별 한 번 왕복 시간(ms) */
export const CYCLE_MS: Record<Exclude<Mode, "off">, number> = {
  mist: 1100,
  int: 1100,
  lo: 1250,
  hi: 680,
};
/** INT 에서 한 번 닦고 쉬는 시간 */
export const INT_PAUSE_MS = 2300;

export interface Motor {
  /** 지금 도는 왕복의 시작 시각. 쉬는 중이면 null */
  start: number | null;
  ms: number;
  /** INT 에서 다음 왕복을 시작해도 되는 시각 */
  restUntil: number;
  /** MIST 를 한 번 눌러 둔 것 — 다음 기회에 한 번 닦는다 */
  mist: boolean;
}

export const IDLE: Motor = { start: null, ms: 0, restUntil: 0, mist: false };

/**
 * 모터를 now 로 한 걸음. 단수를 OFF 로 돌려도 도는 중이던 왕복은 끝까지 가서 쉬는 자리에 눕는다.
 * 돌려주는 p 는 지금 왕복의 진행(0~1), 쉬는 중이면 null. started 면 이번에 새 왕복이 시작됐다(소리 낼 때).
 */
export function stepMotor(m: Motor, mode: Mode, now: number): { motor: Motor; p: number | null; started: boolean } {
  let motor = m;
  if (motor.start !== null) {
    const p = (now - motor.start) / motor.ms;
    if (p < 1) return { motor, p, started: false };
    motor = { ...motor, start: null, restUntil: mode === "int" ? now + INT_PAUSE_MS : 0 };
  }
  const go =
    motor.mist || mode === "lo" || mode === "hi" || (mode === "int" && now >= motor.restUntil);
  if (!go) return { motor, p: null, started: false };
  const ms = motor.mist ? CYCLE_MS.mist : CYCLE_MS[mode as Exclude<Mode, "off">];
  return { motor: { ...motor, start: now, ms, mist: false }, p: 0, started: true };
}
