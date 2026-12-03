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
