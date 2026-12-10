import { useId } from "react";

import { BAKER_VIEWBOX, bakerInner } from "./bakerSvg";
import type { Mood } from "./results";

/** 하찮은 토스트 알바생. 그림은 bakerSvg.ts 의 SVG 문자열 그대로(정적 문자열이라 안전). */
export default function Baker({ mood, size = 160, className }: { mood: Mood; size?: number; className?: string }) {
  const id = `bk${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      viewBox={BAKER_VIEWBOX}
      width={size}
      height={(size * 260) / 240}
      className={className}
      role="img"
      aria-label="토스트 알바생"
      dangerouslySetInnerHTML={{ __html: bakerInner(mood, id) }}
    />
  );
}
