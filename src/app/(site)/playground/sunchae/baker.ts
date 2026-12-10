/**
 * 하찮은 토스트 알바생 — 식빵 한 장 몸, 점 눈, 막대 팔다리, 앞치마 선, 뒤집개.
 * SVG 문자열로 만들어서 화면(Baker.tsx)과 OG 이미지 스크립트(scripts/sunchae-og.mjs)가 같이 쓴다.
 * 좌표는 300×300 칸, 몸 중심 (150,150). 실존 인물을 닮게 그리지 않는다.
 */
import type { Mood } from "./results";

export const BAKER_VIEWBOX = "30 20 240 260";
export const TOAST = "#F2C46D";

const BODY =
  "M92 214 Q88 216 88 206 L88 128 C66 122 70 78 106 80 C120 70 138 72 150 82 C162 72 180 70 194 80 C230 78 234 122 212 128 L212 206 Q212 216 202 216 Z";
/** 앞치마: 몸 아래쪽 네모 + 주머니 */
const APRON = "M114 176 L186 176 L182 212 L118 212 Z";
const POCKET = "M138 190 L138 202 L162 202 L162 190";
const LEGS = "M126 214 L122 252 l-10 0 M174 214 L178 252 l10 0";
/** 뒤집개: 손잡이 + 넓적한 날. (x,y) 는 손, angle 은 도. */
const spatula = (x: number, y: number, angle: number) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M0 0 L0 -34"/><path d="M-9 -34 L9 -34 L7 -54 L-7 -54 Z" fill="#fff"/></g>`;

const dots = (r = 3.4, y = 150) =>
  `<circle cx="136" cy="${y}" r="${r}" fill="#222" stroke="none"/><circle cx="164" cy="${y}" r="${r}" fill="#222" stroke="none"/>`;

type Pose = { arms: string; face: string; extra?: string; back?: string };

const POSES: Record<Mood, Pose> = {
  // 길 잃음: 팔 축 처짐, 뒤집개는 바닥에, 물음표
  lost: {
    arms: "M88 160 L66 190 M212 160 L234 190",
    face: `${dots(3)}<ellipse cx="150" cy="166" rx="3.5" ry="4.5"/>`,
    extra: `<path d="M226 64 q0 -14 12 -14 q12 0 10 12 q-2 8 -10 10 l0 8 M238 92 l0 1"/>${spatula(250, 250, 100)}`,
  },
  // 그럭저럭: 일자 입, 뒤집개 들고 축
  meh: {
    arms: "M88 160 L66 190 M212 160 L236 186",
    face: `${dots()}<path d="M145 166 h10"/>`,
    extra: spatula(236, 186, 160),
  },
  // 괜찮음: 작은 웃음, 뒤집개 앞으로
  ok: {
    arms: "M88 160 L66 190 M212 150 L240 140",
    face: `${dots()}<path d="M146 164 q4 4 8 0"/>`,
    extra: spatula(240, 140, 30),
  },
  // 원조: 브이 + 뒤집개
  proud: {
    arms: "M88 146 L62 116 M62 116 l-6 -16 M62 116 l-14 -8 M212 150 L240 140",
    face: `${dots()}<path d="M144 162 q6 6 12 0"/>`,
    extra: spatula(240, 140, 20),
  },
  // 불꽃: 뒤집개 번쩍, 큰 눈, 움직임 선
  fire: {
    arms: "M88 160 L64 186 M212 140 L238 104",
    face: `${dots(4.2, 148)}<path d="M143 162 q7 8 14 0 Z" fill="#222"/>`,
    extra: `${spatula(238, 104, 10)}<path d="M262 92 l14 -4 M264 110 l14 2 M256 74 l10 -10"/>`,
  },
  // 신: 두 팔 만세, 눈 감고 평온, 머리 위 고리
  god: {
    arms: "M90 132 L64 96 M210 132 L236 96",
    face: `<path d="M130 150 h11 M159 150 h11"/><path d="M146 164 q4 4 8 0"/>`,
    back: `<ellipse cx="150" cy="54" rx="36" ry="8" stroke="#E0A800"/>`,
    extra: spatula(236, 96, 0),
  },
};

/** 안쪽 <g> 만. 바깥 <svg> 와 필터는 부르는 쪽이 감싼다. */
export function bakerInner(mood: Mood, filterId: string): string {
  const p = POSES[mood];
  return (
    `<defs><filter id="${filterId}" x="-10%" y="-10%" width="120%" height="120%">` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3"/>` +
    `<feDisplacementMap in="SourceGraphic" scale="4"/></filter></defs>` +
    `<g filter="url(#${filterId})" fill="none" stroke="#222" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">` +
    (p.back ?? "") +
    `<path d="${LEGS}"/><path d="${p.arms}"/>` +
    `<path d="${BODY}" fill="${TOAST}"/><path d="${APRON}" fill="#fff"/><path d="${POCKET}"/>` +
    p.face +
    (p.extra ?? "") +
    `</g>`
  );
}

export function bakerSvg(mood: Mood, filterId = "bk"): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${BAKER_VIEWBOX}">${bakerInner(mood, filterId)}</svg>`;
}
