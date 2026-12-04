/**
 * 와이퍼 두 개의 자리와 움직임. 그리기와 떨어진 순수 계산이라 테스트한다.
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

/** 한 번 누르면 몇 번 왕복하나 */
export const STROKES = 2;
/** 한 번 누른 움직임 전체 길이(ms) */
export const WIPE_MS = 2200;

/** p(0~1) 시점의 각도. 올라갔다 내려오기를 STROKES 번, 양 끝에서 부드럽게 멈춘다. */
export function wiperAngle(wiper: Wiper, p: number): number {
  const t = Math.min(1, Math.max(0, p));
  const s = (1 - Math.cos(2 * Math.PI * STROKES * t)) / 2;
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
