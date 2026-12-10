/**
 * 「나는 몇 순채?」 링크 미리보기 그림(OG) — 표지 1장 + 결과 칸 10장.
 *
 *   node scripts/sunchae-og.mjs
 *
 * 결과 문구(results.ts)와 캐릭터(bakerSvg.ts)를 그대로 읽는다(Node 23 의 TS 타입 지우기).
 * SVG 를 sharp 로 구워 public/og/sunchae/<칸>.jpg 로 둔다. 실명은 넣지 않는다.
 * 글꼴: Apple SD Gothic Neo(맥 기본). 그림을 바꾸면 카톡이 옛 그림을 오래 붙드는 점에 주의.
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

import { BAKER_VIEWBOX, bakerInner } from "../src/app/(site)/playground/sunchae/bakerSvg.ts";
import { RESULTS } from "../src/app/(site)/playground/sunchae/results.ts";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/og/sunchae");
const FONT = "Apple SD Gothic Neo, Noto Sans KR, sans-serif";
const INK = "#2A1E12";
const RED = "#E8572F";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const frame = (inner, mood) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#FFF8EA"/>
<circle cx="80" cy="40" r="260" fill="#FFF0C4"/>
<circle cx="1180" cy="80" r="220" fill="#FFE3C6"/>
<svg x="70" y="95" width="420" height="455" viewBox="${BAKER_VIEWBOX}">${bakerInner(mood, "f")}</svg>
${inner}
</svg>`;

async function write(name, svg) {
  await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(path.join(OUT, `${name}.jpg`));
  console.log(`${name}.jpg`);
}

mkdirSync(OUT, { recursive: true });

await write(
  "cover",
  frame(
    `<text x="560" y="230" font-family="${FONT}" font-size="40" font-weight="700" fill="${RED}">알바 장인 테스트</text>
<text x="556" y="340" font-family="${FONT}" font-size="104" font-weight="800" fill="${INK}">나는 몇 순채?</text>
<text x="560" y="420" font-family="${FONT}" font-size="36" fill="${INK}" opacity="0.7">숫자가 클수록 장인. 친구랑 비교해 봐!</text>`,
    "proud",
  ),
);

for (const r of RESULTS) {
  const size = r.label.length >= 3 ? 190 : 220;
  await write(
    r.key,
    frame(
      `<text x="560" y="150" font-family="${FONT}" font-size="40" font-weight="700" fill="${RED}">나는 몇 순채?</text>
<text x="550" y="370" font-family="${FONT}" font-size="${size}" font-weight="800" fill="${INK}">${esc(r.label)}<tspan font-size="80" dx="12">순채</tspan></text>
${r.origin ? `<rect x="562" y="398" width="110" height="52" rx="26" fill="#FFD75E" stroke="${INK}" stroke-width="3"/><text x="617" y="434" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="${INK}">원조</text>` : ""}
<text x="560" y="${r.origin ? 510 : 470}" font-family="${FONT}" font-size="48" font-weight="700" fill="${INK}">「${esc(r.title)}」</text>`,
      r.mood,
    ),
  );
}
