/**
 * 「계란 한판 진행률」 링크 미리보기 그림(OG) 한 장.
 *
 *   node scripts/egg-tray-og.mjs
 *
 * 링크마다 같은 그림을 쓴다 — 친구 이름·생일은 그림에 넣지 않는다.
 * 글꼴: Apple SD Gothic Neo(맥 기본). 그림을 바꾸면 카톡이 옛 그림을 오래 붙드는 점에 주의.
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/og/egg-tray");
const FONT = "Apple SD Gothic Neo, Noto Sans KR, sans-serif";
const INK = "#2A1E12";
const RED = "#D9391C";
const EGG = "M0 -38 C22 -38 33 -6 33 12 C33 30 18 40 0 40 C-18 40 -33 30 -33 12 C-33 -6 -22 -38 0 -38 Z";

// 6×5 판, 29알 + 차오르는 1알
let cells = "";
for (let i = 0; i < 30; i++) {
  const cx = 24 + (i % 6) * 92 + 46;
  const cy = 24 + Math.floor(i / 6) * 92 + 46;
  cells += `<g transform="translate(${cx} ${cy})"><circle r="40" fill="url(#c)" stroke="${INK}" stroke-opacity="0.25" stroke-width="2"/>`;
  cells +=
    i < 29
      ? `<path d="${EGG}" fill="url(#s)" stroke="#6B4426" stroke-opacity="0.55" stroke-width="2"/><ellipse cx="-11" cy="-14" rx="6" ry="10" fill="#fff" opacity="0.75" transform="rotate(20)"/>`
      : `<path d="${EGG}" fill="#fff" fill-opacity="0.35"/><path d="${EGG}" fill="url(#s)" clip-path="url(#k)"/><path d="${EGG}" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="7 6"/>`;
  cells += "</g>";
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
<radialGradient id="s" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#F7DCBC"/><stop offset="0.55" stop-color="#DCA577"/><stop offset="1" stop-color="#A96D40"/></radialGradient>
<radialGradient id="c" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stop-color="#9C8D76"/><stop offset="1" stop-color="#B3A58E"/></radialGradient>
<clipPath id="k"><rect x="-40" y="-2" width="80" height="44"/></clipPath>
</defs>
<rect width="1200" height="630" fill="#FFF8EA"/>
<circle cx="70" cy="30" r="260" fill="#FFF0B8"/>
<circle cx="1180" cy="90" r="220" fill="#FFE2C4"/>
<g transform="translate(60 92) scale(0.8)">
<rect x="4" y="4" width="592" height="502" rx="28" fill="#CDC1AB" stroke="${INK}" stroke-width="5"/>
${cells}
</g>
<text x="590" y="190" font-family="${FONT}" font-size="38" font-weight="700" fill="${RED}">서른 된 친구 놀리기</text>
<text x="586" y="300" font-family="${FONT}" font-size="92" font-weight="800" fill="${INK}">계란 한판</text>
<text x="586" y="400" font-family="${FONT}" font-size="92" font-weight="800" fill="${INK}">진행률</text>
<text x="590" y="480" font-family="${FONT}" font-size="40" font-weight="700" fill="${INK}" opacity="0.75">너 지금 몇 %야?</text>
<text x="590" y="535" font-family="${FONT}" font-size="30" fill="${INK}" opacity="0.55">99.9999999% … 100%</text>
</svg>`;

mkdirSync(OUT, { recursive: true });
await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(path.join(OUT, "cover.jpg"));
console.log("cover.jpg");
