/**
 * 「계란 한판 진행률」 링크 미리보기 그림(OG) 한 장 — 페이지와 같은 하찮은 그림체.
 *
 *   node scripts/egg-tray-og.mjs
 *
 * 손떨림 필터·Gaegu 글꼴을 그대로 쓰려고 크롬 헤드리스로 HTML 을 찍고 sharp 로 jpg 로 굽는다(인터넷 필요 — 글꼴).
 * 링크마다 같은 그림 — 친구 이름·생일은 넣지 않는다. 그림을 바꾸면 카톡이 옛 그림을 오래 붙드는 점에 주의.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/og/egg-tray");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const EGG = "M0 -21 C12 -21 18 -4 18 6 C18 16 10 21 0 21 C-10 21 -18 16 -18 6 C-18 -4 -12 -21 0 -21 Z";
const BODY = "#F6E7C8";

const rnd = (i, k) => {
  let h = Math.imul(i + 1, 2654435761) ^ Math.imul(k + 1, 40503);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return (((h ^ (h >>> 13)) >>> 0) % 1000) / 1000;
};
const eyes = (y = 2) => `<circle cx="-6" cy="${y}" r="1.9" fill="#222" stroke="none"/><circle cx="6" cy="${y}" r="1.9" fill="#222" stroke="none"/>`;
const faces = [eyes(), `${eyes()}<path d="M-2 9 h4"/>`, `<path d="M-9 3 h5 M4 3 h5"/>`, `${eyes()}<path d="M-2 9 q2 2 4 0"/>`];

// 꽉 찬 판 + 판 밖에서 땀 흘리는 한 알
const TW = 356;
const TH = 302;
let s = `<path d="M6 8 Q${TW / 2} 2 ${TW - 6} 7 Q${TW - 1} ${TH / 2} ${TW - 5} ${TH - 6} Q${TW / 2} ${TH + 1} 7 ${TH - 5} Q1 ${TH / 2} 6 8 Z" fill="#E4DCCB"/>`;
for (let i = 0; i < 30; i++) {
  const cx = 16 + (i % 6) * 54 + 27;
  const cy = 16 + Math.floor(i / 6) * 54 + 27;
  s += `<circle cx="${cx}" cy="${cy}" r="21" fill="#D3C8B3" stroke-width="2.5"/>`;
}
for (let i = 0; i < 30; i++) {
  const cx = 16 + (i % 6) * 54 + 27;
  const cy = 16 + Math.floor(i / 6) * 54 + 24;
  s += `<g transform="translate(${cx} ${cy}) rotate(${(rnd(i, 1) - 0.5) * 16})"><path d="${EGG}" fill="${BODY}"/>${faces[Math.floor(rnd(i, 2) * 4)]}</g>`;
}
s += `<g transform="translate(${TW + 46} ${TH - 30}) rotate(8)"><path d="M-7 19 L-9 34 l-6 0 M7 19 L9 34 l6 0"/><path d="M-16 4 L-27 14 M16 4 L27 14"/><path d="${EGG}" fill="${BODY}"/>${eyes(3)}<path d="M-3 10 h6"/><path d="M20 -16 c 3 5 0 8 -3 5 c -2 -3 1 -5 3 -5 z" fill="#BFE6FF" stroke-width="2"/></g>`;

const html = `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Gaegu:wght@700&display=swap" rel="stylesheet">
<style>body{margin:0;width:1200px;height:630px;background:#FFFDF7;font-family:Gaegu;font-weight:700;color:#222;display:flex;align-items:center;gap:44px;padding:0 60px;box-sizing:border-box}
.t p{margin:0}.k{font-size:38px;color:#888}.h{font-size:100px;white-space:nowrap;line-height:.95;margin-top:6px!important}.n{font-size:64px;color:#e0412a;margin-top:22px!important}.n small{font-size:32px;color:#666}</style>
<svg viewBox="-6 -6 ${TW + 110} ${TH + 30}" width="520"><defs><filter id="p" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="4.5"/></filter></defs>
<g filter="url(#p)" fill="none" stroke="#222" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>
<div class="t"><p class="k">30살 = 계란 30알 = 한판</p><p class="h">계란 한판<br>몇 % 찼어?</p><p class="n">102<small>.0738256</small>%</p></div>`;

const dir = mkdtempSync(path.join(tmpdir(), "egg-og-"));
writeFileSync(path.join(dir, "og.html"), html);
const png = path.join(dir, "og.png");
execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=5000", "--force-device-scale-factor=1", "--window-size=1200,630", `--screenshot=${png}`, `file://${dir}/og.html`], { stdio: "ignore" });
mkdirSync(OUT, { recursive: true });
await sharp(png).jpeg({ quality: 88 }).toFile(path.join(OUT, "cover.jpg"));
console.log("cover.jpg");
