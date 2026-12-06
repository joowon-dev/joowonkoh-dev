// 그림·글자를 무대에 맞추는 순수 계산. 캔버스 없이 테스트하려고 paint.ts 에서 뗐다.

/** 오려 낸 그림을 높이 maxH 로 맞추되, 폭이 maxW 를 넘으면 폭에 맞춰 줄인다. */
export function fitFigure(imgW: number, imgH: number, maxH: number, maxW: number): { w: number; h: number } {
  const w = (maxH * imgW) / imgH;
  if (w <= maxW) return { w, h: maxH };
  return { w: maxW, h: (maxW * imgH) / imgW };
}

/** 글자(이모지 묶음 포함) 단위로 쪼갠다. */
function graphemes(s: string): string[] {
  const Seg = (Intl as unknown as { Segmenter?: new (l?: string, o?: object) => { segment(s: string): Iterable<{ segment: string }> } }).Segmenter;
  if (Seg) return [...new Seg("ko", { granularity: "grapheme" }).segment(s)].map((x) => x.segment);
  return [...s];
}

/** 폭 maxW 로 줄을 나눈다. maxLines 를 넘으면 마지막 줄을 「…」로 끝낸다. */
export function wrapLines(text: string, measure: (s: string) => number, maxW: number, maxLines: number): string[] {
  const out: string[] = [];
  for (const para of text.split(/\r?\n/)) {
    let line = "";
    for (const ch of graphemes(para)) {
      if (line && measure(line + ch) > maxW) {
        out.push(line);
        line = ch;
      } else line += ch;
    }
    out.push(line);
  }
  if (out.length <= maxLines) return out;
  const kept = out.slice(0, maxLines);
  let last = kept[maxLines - 1];
  while (last && measure(last + "…") > maxW) last = graphemes(last).slice(0, -1).join("");
  kept[maxLines - 1] = last + "…";
  return kept;
}

export type TreeLayout = {
  /** 사람 그림 하나의 크기(무대 px) */
  fw: number;
  fh: number;
  /** 사람마다 그림 가운데(무대 px). 위에서부터 1·2·3 */
  pos: { x: number; y: number }[];
};

/**
 * 그림 비율에 따라 트리를 짠다. 아래 줄은 윗줄 그림 높이의 ROW 만큼 내린다(사람 사진은 머리가 윗줄 가슴께에).
 * 같은 줄 이웃 간격은 그림 폭에 비례 — 세로로 긴 사람 사진(얼굴이 가운데 좁게)은 어깨끼리 겹치게 빼곡히,
 * 동글동글 넓은 그림(캐릭터·얼굴 클로즈업)은 얼굴이 넓어서 가장자리만 겹치게 벌린다.
 */
export function treeLayout(
  imgW: number,
  imgH: number,
  stageW: number,
  stageH: number,
  maxH = 0.27 * stageH,
): TreeLayout {
  // 0(세로로 긴 사람) → 1(동글동글 넓은 그림)
  const round = Math.min(1, Math.max(0, (imgW / imgH - 0.5) / 0.4));
  const NEIGHBOR = 0.55 + 0.3 * round;
  // 넓은 그림은 얼굴이 가운데 크게 있어서 아랫줄 머리가 얼굴을 덮지 않게 더 내린다.
  const ROW = 0.42 + 0.22 * round;
  // 맨 아랫줄(폭 2·NEIGHBOR+1 배)이 무대 폭 92% 안에 들어가게 폭을 막는다.
  const maxW = (stageW * 0.92) / (2 * NEIGHBOR + 1);
  const { w: fw, h: fh } = fitFigure(imgW, imgH, maxH, maxW);
  const dx = Math.max(stageW * 0.12, fw * NEIGHBOR);
  const dy = fh * ROW;
  const cx = stageW / 2;
  const midY = 0.43 * stageH;
  const pos = [
    { x: cx, y: midY - dy },
    { x: cx - dx / 2, y: midY },
    { x: cx + dx / 2, y: midY },
    { x: cx - dx, y: midY + dy },
    { x: cx, y: midY + dy },
    { x: cx + dx, y: midY + dy },
  ];
  return { fw, fh, pos };
}
