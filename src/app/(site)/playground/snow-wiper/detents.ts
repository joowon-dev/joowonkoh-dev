import type { Mode } from "./wiper";

/**
 * 와이퍼 레버의 걸쇠(딸깍 걸리는 자리)와 끝 링. 진짜 레버처럼:
 * 위로 올리면 MIST(손을 떼면 OFF 로 튕겨 돌아온다), 아래로 한 칸씩 INT·LO·HI.
 * 각도는 도(°), 위로 들수록 +.
 */
export const DETENTS: { mode: Mode; deg: number; label: string }[] = [
  { mode: "mist", deg: 9, label: "MIST" },
  { mode: "off", deg: 0, label: "OFF" },
  { mode: "int", deg: -8, label: "INT" },
  { mode: "lo", deg: -16, label: "LO" },
  { mode: "hi", deg: -24, label: "HI" },
];

export const STALK_MIN = DETENTS[DETENTS.length - 1].deg - 3;
export const STALK_MAX = DETENTS[0].deg + 3;

/** 레버 각도에서 가장 가까운 걸쇠 */
export function nearestDetent(deg: number) {
  return DETENTS.reduce((best, d) => (Math.abs(d.deg - deg) < Math.abs(best.deg - deg) ? d : best));
}

export function detentOf(mode: Mode) {
  return DETENTS.find((d) => d.mode === mode) ?? DETENTS[1];
}

/** 끝 링 한 칸이 도는 각도. 칸마다 붓 굵기(CSS px 반지름)가 하나씩 */
export const RING_STEP = 55;
export const RING_SIZES = [5, 10, 17, 27];
export const RING_MIN = -12;
export const RING_MAX = (RING_SIZES.length - 1) * RING_STEP + 12;

/** 링 각도에서 걸리는 칸 */
export function ringIndex(deg: number): number {
  return Math.min(RING_SIZES.length - 1, Math.max(0, Math.round(deg / RING_STEP)));
}
