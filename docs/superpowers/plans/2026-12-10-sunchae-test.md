# 나는 몇 순채? Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 질문 12개로 0~99 「n순채」 알바력을 내고, 결과 링크로 친구와 비교하는 놀이터 페이지.

**Architecture:** 데이터(`questions.ts`·`results.ts`)와 순수 계산(`score.ts`·`pair.ts`)을 나누고, 화면은
클라이언트 컴포넌트 하나(`Quiz.tsx`)가 시작→질문→결과를 돈다. 결과 공유 주소는 **정적 경로**
`/playground/sunchae/r/[n]` (generateStaticParams 10개) — 칸마다 고정 OG 이미지를 붙이고 edge 런타임이
필요 없다. 친구 결과는 「나도 해보기」 링크 `/playground/sunchae?from=7` 로 들고 간다(클라이언트에서 읽음).

**Tech Stack:** Next 16 App Router, React, Tailwind v4, vitest, sharp(OG 굽기, 기존 `scripts/yourmealmymeal-og.mjs` 방식).

**Spec:** `docs/superpowers/specs/2026-12-10-sunchae-test-design.md`

## Global Constraints

- 결과 칸: `0 · 0.5 · 1 · 2(원조) · 3 · 5 · 7 · 10 · 30 · 99`. 주소·파일 키는 `0-5` (점→줄표).
- 이순채 님 사진·영상 캡처 금지, 이삭토스트 로고·간판 흉내 금지, 본인을 깎는 문구 금지.
- 실명은 페이지 안 설명과 하단 고지에만. `<title>`·OG 제목·OG 이미지엔 「나는 몇 순채?」만.
- 하단 고지: 「영상 속 이순채 님께 반한 팬이 만든 놀이예요. 본인·매장과 관계없어요.」
- 감춘 페이지: `robots: { index: false, follow: false }`, `next-sitemap.config.js` exclude, `projects.ts` 에 `hidden: true`.
- 정적이 아닌 라우트를 만들지 않는다(만들면 `runtime = "edge"` 필수). `npm run pages:build` 로 확인.
- eslint: effect 안 setState 금지, 렌더 중 ref 금지.

## Review Focus

1. 주소의 칸이 이상할 때(`/r/abc`, `?from=999`) — `/r/abc` 는 404, `?from=` 이상하면 무시하고 일반 시작.
2. 모든 칸이 실제로 나올 수 있어야 한다(최솟값 답 → 0순채, 최댓값 답 → 99순채) — score 테스트.
3. 중간에 뒤로 가기·새로고침 — 처음부터 다시(상태 저장 안 함). 질문 화면에 「이전」 버튼으로 답 고치기.
4. 공유 버튼: Web Share 없는 데스크톱에선 클립보드 복사 + 「복사했어요」 표시.
5. 좁은 폰(360px)에서 긴 보기 문구가 버튼 밖으로 넘치지 않음(`break-keep`, 줄바꿈 허용).

---

### Task 1: 데이터와 계산

**Files:**
- Create: `src/app/(site)/playground/sunchae/results.ts`, `questions.ts`, `score.ts`, `pair.ts`
- Test: `src/app/(site)/playground/sunchae/score.test.ts`, `pair.test.ts`

**Interfaces:**
- Produces:
  - `type ResultKey = "0"|"0-5"|"1"|"2"|"3"|"5"|"7"|"10"|"30"|"99"`
  - `type Result = { key: ResultKey; label: string /* "0.5" */; title: string; lines: string[]; buddy: ResultKey; mood: Mood; origin?: true }`
  - `type Mood = "lost"|"meh"|"ok"|"proud"|"fire"|"god"` (캐릭터 표정)
  - `RESULTS: Result[]` (오름차순), `findResult(key: string | null | undefined): Result | null`
  - `type Choice = { text: string; score: number }`, `type Question = { kind: "work"|"self"; text: string; choices: Choice[] }`, `QUESTIONS: Question[]` (12개, work 8 + self 4, 섞어 둠)
  - `maxScore(): number`, `resultFor(answers: number[] /* 질문별 고른 보기 index */): Result`
  - `pairLine(friend: Result, me: Result): string`

- [ ] **Step 1: 테스트**
  - `resultFor(모두 최저점 보기)` → key `"0"`; `resultFor(모두 최고점 보기)` → key `"99"`.
  - 0..maxScore 모든 합에 대해 결과가 하나로 정해지고, 10칸이 모두 한 번 이상 나온다(합 → 칸 함수 `bandFor(total)` 를 export 해 직접 검사).
  - 모든 질문의 보기 점수 최솟값 0, 각 질문 보기 3~4개.
  - `findResult("0-5")?.label === "0.5"`, `findResult("abc") === null`, `findResult("2")?.origin === true`.
  - 모든 `buddy` 가 존재하는 다른 칸.
  - `pairLine`: 같은 칸 / 친구가 위 / 내가 위 / 차이 큼(인덱스 차 ≥5) 각각 다른 문구, 빈 문자열 아님.
- [ ] **Step 2:** `npx vitest run "src/app/(site)/playground/sunchae"` → FAIL
- [ ] **Step 3: 구현.** 점수 구간: 총점 비율 r = total/max 로 칸 경계 `[0.06,0.14,0.24,0.34,0.48,0.62,0.76,0.88,0.97]` (0 과 99 가 드물고 가운데가 넓다). 문구 초안은 Claude 가 쓰고 PR 에서 주원 검토.
- [ ] **Step 4:** 테스트 PASS
- [ ] **Step 5:** 커밋

### Task 2: 캐릭터

**Files:** Create `src/app/(site)/playground/sunchae/Baker.tsx`

**Interfaces:** Produces `Baker({ mood: Mood; size?: number }): JSX` — 하찮은 토스트 알바생 SVG(앞치마·뒤집개), mood 별 표정·소품만 다름.

- [ ] **Step 1:** hachan-character 스킬 지침대로 SVG 그리기(실존 인물 닮게 그리지 않음).
- [ ] **Step 2:** 커밋

### Task 3: 화면·라우트

**Files:**
- Create: `sunchae/page.tsx`, `sunchae/r/[n]/page.tsx`, `sunchae/Quiz.tsx`, `sunchae/sunchae.css`
- Modify: `src/components/HideOnAdmin.tsx` (OWN_SHELL·BARE_MAIN 에 `/playground/sunchae`), `next-sitemap.config.js` (exclude `/playground/sunchae`, `/playground/sunchae/*`), `src/lib/projects.ts` (hidden 항목)

**Interfaces:**
- Consumes: Task 1 전부, `Baker`.
- `Quiz({ initial?: ResultKey })` — `initial` 있으면 그 결과를 「친구 결과」 화면으로 먼저(제목 「친구는 n순채!」, 버튼 「나도 해보기」 → `/playground/sunchae?from=<key>`). 없으면 `useSearchParams().get("from")` → `findResult` 로 친구 결과(있으면 끝난 뒤 비교 카드 + `pairLine`).
- 내 결과 공유 주소: `https://joowonkoh.com/playground/sunchae/r/<key>`.
- `r/[n]/page.tsx`: `generateStaticParams` = 10칸, `dynamicParams = false`, `generateMetadata` 로 제목 「나는 몇 순채? — n순채」, OG `/og/sunchae/<key>.jpg`.
- `page.tsx`: 제목 「나는 몇 순채? — 알바 장인 테스트」, OG `/og/sunchae/cover.jpg`. `useSearchParams` 때문에 `Quiz` 를 `Suspense` 로 감싼다.

- [ ] **Step 1:** 구현 후 `npx eslint` (바꾼 파일만), `npx tsc --noEmit`.
- [ ] **Step 2:** 개발 서버에서 폰 크기로 처음→결과, `/r/7`, `?from=7` 비교, `/r/abc` 404 확인.
- [ ] **Step 3:** 커밋

### Task 4: OG 이미지

**Files:** Create `scripts/sunchae-og.mjs`, `public/og/sunchae/{cover,0,0-5,1,2,3,5,7,10,30,99}.jpg`

- [ ] **Step 1:** `RESULTS` 문구·Baker SVG 를 쓰는 대신 스크립트 안에 칸 숫자·칭호만 두고 SVG → sharp 로 1200×630 jpg. 「나는 몇 순채?」 + 큰 숫자 + 칭호. 실명 없음.
- [ ] **Step 2:** `node scripts/sunchae-og.mjs` → 11장, 한 장 눈으로 확인.
- [ ] **Step 3:** 커밋

### Task 5: 최종 확인

- [ ] `npx vitest run "src/app/(site)/playground/sunchae"` PASS
- [ ] `npm run pages:build` (막히면 `npm_config_legacy_peer_deps=true npx @cloudflare/next-on-pages`) 성공
- [ ] PR 생성(머지는 주원 요청 시)
