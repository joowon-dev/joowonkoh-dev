// 트리 카드의 자리 — 1080×1350 기준으로 잡고 w 에 맞춰 늘이고 줄인다.
// 위에서부터 1·2·3 칸. 이웃 줄 칸은 반 칸씩 엇갈려 있어서, 줄 간격(290)은
// 대각선 거리(hypot(165, 290) ≈ 334)가 지름(300)보다 크도록 잡았다.

export type Slot = { cx: number; cy: number; r: number };

export type TreeLayout = {
  slots: Slot[];
  star: { cx: number; cy: number; r: number };
  trunk: { x: number; y: number; w: number; h: number };
  caption: { x: number; y: number };
};

const R = 150;
const STEP_X = 330;
const ROWS = [330, 620, 910];

export function treeLayout(w = 1080, h = 1350): TreeLayout {
  const k = w / 1080;
  const ky = h / 1350;
  const mid = 540;
  const slots: Slot[] = [];
  ROWS.forEach((cy, i) => {
    const n = i + 1;
    for (let j = 0; j < n; j++) {
      const cx = mid + (j - (n - 1) / 2) * STEP_X;
      slots.push({ cx: cx * k, cy: cy * ky, r: R * Math.min(k, ky) });
    }
  });
  return {
    slots,
    star: { cx: mid * k, cy: 140 * ky, r: 70 * Math.min(k, ky) },
    trunk: { x: (mid - 60) * k, y: 1075 * ky, w: 120 * k, h: 85 * ky },
    caption: { x: mid * k, y: 1245 * ky },
  };
}

/** 사진 가운데에서 잘라 낼 정사각형. */
export function coverCrop(iw: number, ih: number): { sx: number; sy: number; size: number } {
  const size = Math.min(iw, ih);
  return { sx: (iw - size) / 2, sy: (ih - size) / 2, size };
}
