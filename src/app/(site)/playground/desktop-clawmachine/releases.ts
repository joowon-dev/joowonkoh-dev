/**
 * 바탕화면 인형뽑기의 배포 이력. 바탕화면 큐피트 페이지의 releases.ts 와 같은 규칙이다.
 *
 * **최신 버전의 주소는 버전이 올라가도 그대로다** — `/downloads/DesktopClaw-mac.dmg`.
 * 파일 이름에 버전을 달면 새 빌드마다 크롬과 SmartScreen 입장에서 처음 나온 파일이 되어
 * 쌓이던 다운로드 평판이 0으로 돌아간다. 지난 버전은 `public/downloads/desktop-clawmachine/v<버전>/` 에.
 *
 * 맥 파일은 **이 맥에서 공증한 것**이라야 한다(desktop-clawmachine 의 `./mac/notarize.sh`).
 * CI 가 만든 맥 산출물은 임시 서명이라 Gatekeeper 가 막는다. 윈도우 파일은 CI 릴리스에서:
 *   gh release download v<버전> -R joowon-dev/desktop-clawmachine -p 'DesktopClaw-win*'
 *
 * 다른 앱보다 파일이 크다(9MB 안팎) — 윈도우와 맥 13 에서 배경을 지우는 작은 모델(u2netp)과
 * 그걸 돌리는 onnxruntime 을 앱에 담아서다.
 */

export type Build = { href: string; size: string };

export type Release = {
  version: string;
  date: string;
  latest?: boolean;
  notes: string[];
  mac: Build;
  windows: Build;
  windowsZip: Build;
};

export const RELEASES: Release[] = [
  {
    version: "1.0.0",
    date: "2026-12-21",
    latest: true,
    notes: [
      "바탕화면 바닥이 인형뽑기 기계가 됩니다. 놀기 키(⌥⇧C / Alt+Shift+C)를 누르면 ← → 로 집게를 옮기고 ↓ 로 내려요.",
      "좋아하는 캐릭터 그림을 넣으면 배경을 지워 인형으로 만들어 떨어뜨립니다. 지우개와 되살리기 붓으로 다듬을 수 있어요.",
      "뽑은 인형은 화면 오른쪽 꺼내는 곳으로 나오고, 누르면 컬렉션이 열려요. 다시 넣어 또 뽑을 수 있어요.",
      "⌥⇧H(Alt+Shift+H) 한 번이면 기계가 통째로 숨어요.",
    ],
    mac: { href: "/downloads/DesktopClaw-mac.dmg", size: "9.0MB" },
    windows: { href: "/downloads/DesktopClaw-win-Setup.exe", size: "8.7MB" },
    windowsZip: { href: "/downloads/DesktopClaw-win-x64.zip", size: "8.5MB" },
  },
];

export const LATEST = RELEASES.find((r) => r.latest) ?? RELEASES[0];
