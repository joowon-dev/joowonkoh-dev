// 트리 장면의 시간표. t(초)만 받아 무엇이 어디에 얼마나 보이는지 돌려준다.
// 그리기(stage.ts)와 나눠 둔 것은 이 순서를 테스트로 묶어 두려고다.
// 좌표는 무대(세로 9:16)의 비율 — x 는 사람 가운데, y 는 사람 그림의 가운데.

export type Figure = { x: number; y: number; row: number };

/**
 * 위에서부터 1·2·3. 같은 줄 이웃은 어깨끼리 겹치고(얼굴은 안 겹친다),
 * 아래 줄 머리가 윗줄 가슴께에 오게 빼곡히 — 한 덩어리 트리처럼 보이게.
 */
export const FIGURES: Figure[] = [
  { x: 0.5, y: 0.32, row: 0 },
  { x: 0.44, y: 0.43, row: 1 },
  { x: 0.56, y: 0.43, row: 1 },
  { x: 0.38, y: 0.54, row: 2 },
  { x: 0.5, y: 0.54, row: 2 },
  { x: 0.62, y: 0.54, row: 2 },
];

const DROP_DUR = 0.5;
/** 떨어지기 시작하는 높이(무대 높이 비율만큼 위에서) */
const DROP_FROM = 0.28;

export const TIMING = {
  drop: [0.5, 1.1, 1.6, 2.2, 2.65, 3.1],
  star: 4.0,
  garland: [4.5, 5.9] as [number, number],
  snow: 4.6,
  stickers: 6.0,
  message: 7.0,
  end: 8.0,
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** 0→1, 끝에서 한 번 통통 튀는 착지 */
function bounce(p: number): number {
  const n = 7.5625;
  const d = 2.75;
  if (p < 1 / d) return n * p * p;
  if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75;
  if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375;
  return n * (p -= 2.625 / d) * p + 0.984375;
}

const ramp = (t: number, start: number, dur: number) => clamp((t - start) / dur);

export type SceneState = {
  figures: { x: number; y: number; alpha: number; scale: number }[];
  star: number;
  garland: number;
  snow: number;
  stickers: number;
  message: number;
};

export function sceneAt(t: number): SceneState {
  const figures = FIGURES.map((f, i) => {
    const p = ramp(t, TIMING.drop[i], DROP_DUR);
    const alpha = p === 0 ? 0 : clamp(p * 5);
    const y = p >= 1 ? f.y : f.y - (1 - bounce(p)) * DROP_FROM;
    // 닿는 순간 살짝 눌렸다 펴진다
    const squash = p > 0.35 && p < 1 ? 1 - Math.sin(((p - 0.35) / 0.65) * Math.PI) * 0.05 : 1;
    return { x: f.x, y, alpha, scale: squash };
  });
  return {
    figures,
    star: ramp(t, TIMING.star, 0.5),
    garland: ramp(t, TIMING.garland[0], TIMING.garland[1] - TIMING.garland[0]),
    snow: ramp(t, TIMING.snow, 0.8),
    stickers: ramp(t, TIMING.stickers, 0.5),
    message: ramp(t, TIMING.message, 0.6),
  };
}
