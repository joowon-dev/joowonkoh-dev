# 내 크리스마스 트리 릴스판 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 사진 1장 → 오려 낸 사람 6명이 1·2·3 트리로 쌓이는 장면을 링크로 보내고, 받는 사람이 사이트에서 메시지와 함께 본다.

**Architecture:** 장면은 시간 t 만 받는 순수 함수(`scene.ts`)와 그것을 그리는 canvas 렌더러(`stage.ts`)로 나눈다. 오려 내기는 `cutout.ts`(MediaPipe), 저장은 `db.ts` + 마이그레이션. 화면은 `Maker.tsx`/`Viewer.tsx`, `page.tsx` 가 `?t=` 로 갈라 준다.

**Tech Stack:** Next.js(저장소 버전), canvas 2D, @mediapipe/tasks-vision ImageSegmenter, Supabase(rpc), vitest.

**Spec:** `docs/superpowers/specs/2026-12-03-my-tree-reel-design.md`

## Global Constraints
- 원본 사진은 업로드 금지 — 오려 낸 webp(≤100KB)만.
- 줄 1·2·3, 같은 사람 6명. 이름 ≤12자, 한마디 ≤80자. 만료 2027-01-31(KST 끝). IP 당 시간당 20개.
- 정적 페이지, 숨김 유지(noindex, 사이트맵 제외 이미 있음). 화면 글자 한글. 음악 없음.
- repo 린트: effect 안 동기 setState 금지, 렌더 중 ref 금지.

## Review Focus
1. 사람이 없는 사진(풍경) → 마스크가 거의 빔 → 「사람을 못 찾았어요」 안내, 링크 못 만듦.
2. 없는/만료된/엉터리 `?t=` → 「트리를 찾을 수 없어요」 + 나도 만들기.
3. Supabase 환경변수 없음·네트워크 실패 → 만들기는 오류 문구, 미리보기는 그대로.
4. 아주 큰 사진·가로 사진 → 줄여서 분리, 사람 영역만 잘라 세로로 맞춤.
5. 메시지에 HTML·줄바꿈·이모지 → 글자 그대로 보이고 깨지지 않음(캔버스 줄바꿈).

---

### Task 1: 장면 시간표 (scene.ts)
**Files:** Create `my-tree/scene.ts`, Test `my-tree/scene.test.ts`; Delete `geometry.ts`, `geometry.test.ts`, `draw.ts`, `MyTree.tsx`(Task 4에서).
**Produces:**
- `FIGURES: {x:number; y:number; row:number}[]` (0..1 비율 좌표, 6개, 위→아래, 1·2·3)
- `TIMING = { drop: number[], star: number, garland: [number, number], snow: number, stickers: number, message: number, end: number }`
- `sceneAt(t: number): { figures: {x:number;y:number;alpha:number;scale:number}[]; star: number; garland: number; snow: number; stickers: number; message: number }` (모든 값 0..1, figures 는 목표 위치 기준 떨어지는 중이면 y 가 위)
- [ ] 테스트: FIGURES 줄 크기 [1,2,3]·줄 가운데 0.5; drop 은 위 줄부터 오름차순; t=0 모든 alpha 0; t=TIMING.end 모든 alpha 1·y=목표·star/garland/snow/stickers/message=1; garland 는 star 이후, message 는 마지막; sceneAt 단조(alpha 가 줄지 않음).
- [ ] 실패 확인 → 구현 → 통과 → 커밋.

### Task 2: 오려 내기 (cutout.ts)
**Files:** Create `my-tree/cutout.ts`, `my-tree/mask.ts`, Test `my-tree/mask.test.ts`.
**Produces:** `maskBounds(mask: Float32Array, w: number, h: number, thr = 0.5): {x:number;y:number;w:number;h:number} | null` (사람 픽셀 < 1% 면 null), `cutoutPerson(file: File): Promise<{ blob: Blob; url: string }>` — 실패 사유를 `Error("no-person" | "decode" | "model")` 로.
- [ ] mask 테스트: 빈 마스크 → null; 가운데 사각형 → 그 경계(+여백 2%); 1% 미만 → null.
- [ ] cutout: 긴 변 1024로 줄여 segment(IMAGE 모드, 모델 `https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite`), confidence mask 를 알파로, bounds 로 자르고, 흰 테두리(8방향 흰 실루엣 6px), 높이 520 이하, webp 품질 0.85→0.5 내려가며 ≤100KB.
- [ ] 통과 → 커밋.

### Task 3: 저장 (마이그레이션 + db.ts)
**Files:** Create `supabase/migrations/20261203000000_my_trees.sql`, `my-tree/db.ts`, Test `my-tree/db.test.ts`.
**Produces:** SQL 함수 `my_tree_create(p_img text, p_name text, p_msg text) returns text`(id 10자, 0/O/1/I/L 빼고), `my_tree_get(p_id text) returns jsonb {img,name,msg} | null`(2027-02-01 00:00 KST 이후 null). TS `createTree(img: Blob, name: string, msg: string): Promise<string>`, `getTree(id: string): Promise<{img:string; name:string; msg:string} | null>`, `isTreeId(s: string): boolean`.
- [ ] 표: id pk, img text(data:image/webp;base64, ≤ 140000자), name ≤12, msg ≤80, ip text, created_at. RLS 켜고 정책 없음. create 는 `request.headers` 의 cf-connecting-ip/x-forwarded-for 로 시간당 20개 넘으면 예외.
- [ ] TS 테스트: isTreeId 형식; blob→data URL 변환 함수 `blobToDataUrl` 접두사 검사.
- [ ] Supabase MCP 로 마이그레이션 적용, `my_tree_create`/`my_tree_get` 을 SQL 로 한 번 호출해 확인 후 테스트 행 삭제.
- [ ] 커밋.

### Task 4: 그리기와 화면
**Files:** Create `my-tree/stage.ts`(drawScene(ctx, img|null, sceneAt(t), msg, name)), `my-tree/Stage.tsx`(rAF 재생·다시 보기), `my-tree/Maker.tsx`, `my-tree/Viewer.tsx`; Modify `my-tree/page.tsx`(Suspense + useSearchParams, 메타데이터 공통 문구).
- [ ] stage: 니트 배경(케이블 무늬+금색 반짝이+작은 트리), 사람 6명, 별, 가랜드(점선 사슬+잎), 눈, 도트 순록·진저브레드, 메시지 카드(줄바꿈).
- [ ] Maker: 사진 고르기 → 오리는 중 표시 → 미리보기 Stage → 이름·한마디 → 링크 만들기 → 공유/복사. Review Focus 1·3·4.
- [ ] Viewer: getTree → Stage + 「다시 보기」「나도 만들기」. Review Focus 2·5.
- [ ] 린트, vitest, `npm run pages:build`, 브라우저로 만들기→링크 열기 끝까지.
- [ ] 커밋 → PR.
