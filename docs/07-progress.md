# 진행 상황 추적

## 현재 버전: v1.8.0

> 마지막 업데이트: 2026-12-22

---

## ✅ 완료된 작업

### v1.8.0 업데이트 — 광고 잠시 끄기

> 쉬운 설명: 앱인토스는 방문객이 충분히 모여야 광고를 승인해 줘요. 그래서 광고 코드는 그대로 두고 "스위치"를 만들어 꺼 두었어요. 그동안은 광고 없이 하루 한 번 무료로 다시 돌릴 수 있어요.

- [x] `src/lib/ads.ts` — 광고 스위치 `ADS_ENABLED` 추가 (기본값: 꺼짐). 꺼져 있으면 광고를 부르지 않아요
- [x] `ResultPage.tsx`, `RoulettePage.tsx` — 광고가 꺼져 있으면 "광고"라는 말이 안 보이게 문구 변경
- [x] `src/data/appInfo.json` — 앱 소개 글과 업데이트 내역 갱신
- [x] `.env.example` — `VITE_ADS_ENABLED` 설명 추가
- [x] `today-roulette.ait` — 다시 빌드 (deploymentId: 01a29ce3-ec13-76ff-94bd-7b08b3d35611)
- [x] 문서 갱신: `01`, `02`, `03`, `04`, `05`, `07`, `08`, `09`

#### 🔍 확인한 것
1. `pnpm run build` → 타입 오류 없이 `.ait` 파일 생성 성공
2. 빌드한 앱을 브라우저에서 직접 눌러 봄: 결과 → 한 번 더 돌리기 → 광고 없이 룰렛 → 최종 결과 저장 ✅
3. 최종 결과가 정해진 뒤에는 결과 화면으로 돌아가도 다시 돌릴 수 없음 ✅
4. 완성된 파일 안에 우리 광고 ID가 없음 ✅
5. 스위치를 켜고 빌드하면 광고 코드가 다시 들어감 ✅ (진짜 광고가 나오는지는 승인 후 확인해야 해요)

> ⚠️ 실제 토스 앱에서의 화면 확인은 아직 하지 않았어요.

### v1.7.0 업데이트 — 재미 요소 & 재방문 유도

> 쉬운 설명: 룰렛이 "한 번 하고 끝"이 아니라 "내일 또 오고 싶은" 앱이 되도록, 눈에 보이는 재미를 여러 개 더했어요. 돈이나 경품 같은 보상은 전혀 없고, 이모지·문구·기록 모으기로만 재미를 줘요.

- [x] 결과 이모지 60개를 `RouletteWheel.tsx` 안에서 `data/emojis.ts` 로 옮겨 **룰렛·결과 카드·홈·달력이 같이 쓰게** 정리
- [x] `ResultCard.tsx` — 이모지 뱃지(통통 튀는 0.6초 애니메이션), "🆕 새로운 칸 발견!", "오늘의 한 줄" 추가
- [x] `RouletteWheel.tsx` — 돌리기 전·중(0.7초마다 바뀜)·후 연출 문구
- [x] `storage/funStatsStorage.ts` 신규 — 🔥 연속 방문 + 📖 도감 저장 (`roulette_fun_stats`), 옛 기록이 있으면 자동으로 만들어 줘요
- [x] `useRouletteGame.ts` — 결과 확정/재추첨 확정 때 `recordFinalized()` 호출
- [x] `components/FunWidgets.tsx` 신규 — 🔥📖 칩, 시간대·요일 인사말, 처음 온 사람 안내, 자정까지 카운트다운, 칭찬 카드
- [x] `components/WeeklyCalendar.tsx` 신규 — 내 기록 화면의 7일 이모지 달력
- [x] `HomePage.tsx`, `FinalResultPage.tsx`, `HistoryPage.tsx` — 위 요소 연결
- [x] `data/funTexts.ts` 신규 — 모든 재미 문구를 한 곳에 모음
- [x] `index.css` — `emoji-pop` 애니메이션 (움직임 줄이기 설정을 켠 사용자는 애니메이션 꺼짐)
- [x] `data/appInfo.json` — 앱 정보 "최근 업데이트" 2026.11.16 + 패치노트
- [x] `today-roulette.ait` — 다시 빌드 (deploymentId: 01a1e1d4-1d13-73a6-bfb8-91421d64c62c)
- [x] 문서 갱신: `01`, `02`, `03`, `09`

#### 🔍 확인한 것
1. `pnpm run typecheck` → 오류 0개
2. `pnpm run build` → 웹 빌드(JS gzip 약 49KB + vendor 52KB)와 `.ait` 생성 성공
3. 연속 방문·도감 계산을 임시 스크립트로 확인: 3일 연속 기록 시 연속 3일, 도감 2개, 이미 모은 칸은 🆕가 안 뜸 ✅
4. 문구에 "대박/운세/행운 강화" 같은 금지 표현이 없는지 검색해서 확인 ✅

> ⚠️ 알려진 점: 실제 토스 앱(샌드박스)에서의 화면 확인은 아직 하지 않았어요. 아래 "남은 작업"의 항목은 그대로예요.

### v1.6.0 업데이트 — 토스 SDK 최신 버전으로 업그레이드

> 이 업데이트가 뭐 하는 건지 쉽게 설명하면? 우리 앱은 "토스 SDK"라는 도구 상자를 빌려서 토스 앱 안에서 움직여요. 토스가 이 도구 상자를 새 버전으로 업그레이드했고(2.x → 3.x), 토스는 앱들이 최소 **3.1 버전 이상**을 쓰길 권장해요. 그래서 우리 앱이 쓰는 도구 상자도 최신 버전인 **3.4.0**으로 교체했어요.

- [x] `package.json` — `@apps-in-toss/web-framework` `2.4.7` → `3.4.0` 로 업그레이드
- [x] `granite.config.ts` → **`apps-in-toss.config.ts`** 로 파일명 변경 (SDK 3.x 공식 마이그레이션 도구 `ait migrate v3` 사용)
  - `brand.displayName`, `brand.icon`, `web.port` 등 3.x에서 사라진 필드 정리 (아이콘/노출명은 이제 Toss 파트너 콘솔에서 직접 관리)
  - `outdir` → `webBundleDir` 로 이름 변경
- [x] `package.json` — `build` 스크립트가 `tsc → vite build → ait build` 순서로 한 번에 실행되도록 통합
  - `build:ait` 스크립트 경로를 `ait.js` → `bin/ait.js` (3.x 새 CLI 위치)로 수정
- [x] `vite.config.ts` — `@apps-in-toss/devtools` unplugin 추가 (브라우저에서 mock SDK로 테스트할 수 있게 해주는 개발용 도구)
- [x] `src/data/appInfo.json` — 앱 정보 화면의 "최근 업데이트" 문구를 오늘 날짜(2026.09.10)로 갱신, 패치노트 항목 추가
- [x] `today-roulette.ait` — 새 SDK 버전으로 다시 빌드 (deploymentId: 01a08a51-a710-75c9-bda8-e6353867b5e3)
- [x] `docs/04-apps-in-toss-checklist.md`, `docs/08-ait-build-guide.md` — 새 설정 파일 이름·필드·명령어로 갱신

#### 🔍 버전 확인 및 실행 테스트 (초등·중학생도 이해할 수 있는 설명)

1. **버전이 진짜 바뀌었는지 확인하는 법**
   - 터미널에서 `npm view @apps-in-toss/web-framework version` 을 치면 토스가 배포한 가장 최신 버전 번호가 나와요. (확인 결과: `3.4.0`)
   - `node_modules/@apps-in-toss/web-framework/package.json` 파일을 열어 `"version"` 값을 보면, 우리 프로젝트에 실제로 설치된 버전을 알 수 있어요. (확인 결과: `3.4.0` ✅ 3.1 이상 조건 충족)
2. **타입 체크** — `pnpm run typecheck` 실행 → 오류 0개 (코드가 SDK와 잘 맞는다는 뜻이에요)
3. **웹 빌드** — `pnpm run build` 실행 → `dist/` 폴더와 `today-roulette.ait` 파일이 문제없이 만들어짐
4. **실행 테스트** — `pnpm run dev` 로 개발 서버를 켜고 브라우저로 접속해서 확인
   - 홈 화면의 카테고리 5개 버튼이 정상적으로 보여요
   - ℹ️ 앱 정보 버튼을 눌렀을 때 "최근 업데이트: 2026.09.10" 문구와 새 패치노트가 잘 보여요

> 한 줄 요약: SDK를 최신 버전으로 바꾼 뒤에도 앱이 예전처럼 잘 켜지고, 잘 빌드되고, 화면도 그대로 잘 나오는 걸 확인했어요!

### v1.5.0 업데이트
- [x] `src/pages/ResultPage.tsx` — 광고 시청 성공 후 `spinRetry()` 즉시 호출 제거, `/roulette?state=isRetry` 로 이동하도록 변경
  - `adFlowStep` 타입에서 `'spinning'` 상태 제거
- [x] `src/pages/RoulettePage.tsx` — `useLocation` 으로 `isRetry` 감지, retry 모드 처리 추가
  - retry 모드 시 `firstResult` 가드 우회, `spinRetry()` + `saveRetryResult()` 호출 후 `/final` 이동
  - 헤딩/안내 문구 retry 모드에 맞게 분기 표시
- [x] `today-roulette.ait` — 빌드 산출물 갱신 (deploymentId: 019e0549-1fcb-73a3-83cb-2b18b069ce8e)

### v1.4.0 업데이트
- [x] `src/lib/ads.ts` — 버그 수정: `loadAd()` + `showAd()` 분리 구조 → `watchAd()` 단일 함수로 통합 (Today-RPS 패턴 적용)
  - **근본 원인**: `useRewardAd.ts`의 `prepareAd()`가 `isAdSupported()=false`이면 mock 진입 전에 에러를 반환하던 구조 결함
  - `_isAitSupported()` 내부 전용 함수로 변경 (public API 불필요)
  - 비 AIT 환경: 1.5초 지연 후 `true` 반환하는 Mock
- [x] `src/features/roulette/hooks/useRewardAd.ts` — 단순화: `prepareAd()` + `triggerAd()` → `startAd()` 단일 콜백
  - `adState` 타입 간소화: `'idle' | 'loading' | 'done' | 'error'` (불필요한 `'ready'`, `'showing'` 제거)
- [x] `src/pages/ResultPage.tsx` — `startAd()` 기반으로 광고 플로우 단순화
- [x] `today-roulette.ait` — 빌드 산출물 갱신 (deploymentId: 019dec56-da9d-7bce-8118-db126ad7ac88) *(v1.5.0에서 재갱신)*

### v1.3.0 업데이트
- [x] `granite.config.ts` — `defineConfig` (AIT v2.x API) 기반으로 전면 교체
  - `@apps-in-toss/web-framework/config` 사용
  - `brand.icon`, `web.port`, `navigationBar` 필드 추가
- [x] `package.json` — `build:ait` 스크립트 추가 (`node_modules/.bin/ait build`)
- [x] `today-roulette.ait` — AIT 빌드 산출물 생성 확인 (v2.4.7, RN 0.84.0 / 0.72.6)
- [x] `docs/08-ait-build-guide.md` — AIT 빌드 가이드 문서 신규 작성

### v1.2.0 업데이트
- [x] `public/favicon.svg` — 룰렛 테마 8섹션 컬러 SVG 파비콘 추가
- [x] `src/lib/ads.ts` — `@apps-in-toss/web-framework` GoogleAdMob SDK로 교체
  - 구버전 `window.__AIT_BRIDGE__` 방식 제거
  - `VITE_AD_ENV` 환경변수로 test/production/자동(Mock) 전환
  - 프로덕션 광고 ID 하드코딩: `ait.v2.live.e5638822a9304075`
- [x] `src/data/appInfo.json` — 앱 정보 및 업데이트 내역 데이터
- [x] `src/components/InfoModal.tsx` — 앱 정보 바텀시트 모달 컴포넌트
- [x] `src/pages/HomePage.tsx` — 모든 홈 상태 헤더에 ⓘ 버튼 + InfoModal 연결
- [x] `.env.example`, `.env.local` — `VITE_AD_ENV` 기반으로 업데이트

### 룰렛 UI 개선 (v1.1.0)
- [x] `RouletteWheel.tsx` — 세그먼트 텍스트 → 이모지 60종 교체 (`RESULT_EMOJIS` 룩업 맵)
- [x] `RouletteWheel.tsx` — 렌더 크기 300px → 340px (viewBox 0 0 300 300 유지, 자동 스케일)
- [x] `RouletteWheel.tsx` — `truncateTitle` 함수 제거 (불필요)

### 프로젝트 초기화
- [x] `package.json` — React 18, Vite 5, TypeScript, React Router DOM v6
- [x] `tsconfig.json` — strict 모드, `@/` 경로 별칭
- [x] `vite.config.ts` — 플러그인, 경로 별칭, 청크 분리 설정
- [x] `index.html` — viewport safe-area, 한국어 lang
- [x] `granite.config.ts` — Apps in Toss 앱 설정
- [x] `.env.example` — 환경변수 템플릿
- [x] `.gitignore` — node_modules, dist, .env.local 등
- [x] `.npmrc` — `shamefully-hoist=true` (Windows pnpm 호환성)

### 핵심 로직
- [x] `src/features/roulette/types.ts` — 핵심 타입 5종
- [x] `src/features/roulette/data/categories.ts` — 5개 카테고리
- [x] `src/features/roulette/data/results.ts` — 60개 결과 데이터
- [x] `src/features/roulette/utils/random.ts` — 무작위 추첨, 회전각 계산
- [x] `src/features/roulette/utils/date.ts` — KST 날짜 유틸
- [x] `src/features/roulette/storage/rouletteStorage.ts` — localStorage CRUD
- [x] `src/lib/ads.ts` — GoogleAdMob SDK 연동 (AIT 리워드 광고 + Dev Mock)
- [x] `src/data/appInfo.json` — 앱 설명, 업데이트 내역

### 훅
- [x] `src/features/roulette/hooks/useRouletteGame.ts` — 게임 상태 중앙 관리
- [x] `src/features/roulette/hooks/useRewardAd.ts` — 광고 상태 관리

### 컴포넌트
- [x] `src/features/roulette/components/CategoryCard.tsx`
- [x] `src/features/roulette/components/RouletteWheel.tsx` — SVG 12칸 룰렛
- [x] `src/features/roulette/components/ResultCard.tsx`
- [x] `src/features/roulette/components/HistoryList.tsx`
- [x] `src/components/InfoModal.tsx` — 앱 정보 바텀시트 모달

### 페이지
- [x] `src/pages/HomePage.tsx`
- [x] `src/pages/CategoryPage.tsx`
- [x] `src/pages/RoulettePage.tsx`
- [x] `src/pages/ResultPage.tsx`
- [x] `src/pages/FinalResultPage.tsx`
- [x] `src/pages/HistoryPage.tsx`

### 앱 엔트리
- [x] `src/main.tsx` — React 18 createRoot
- [x] `src/App.tsx` — HashRouter + Routes
- [x] `src/index.css` — 전역 스타일, 디자인 토큰, 공통 클래스
- [x] `src/vite-env.d.ts` — Vite 환경변수 타입

### 빌드 검증
- [x] TypeScript 타입 체크 통과 (`tsc --noEmit` 오류 없음)
- [x] Vite 프로덕션 빌드 성공 (`npm run build`)
- [x] AIT 빌드 성공 (`npm run build:ait`) → `today-roulette.ait` 생성
- [x] 출력물: `dist/` (총 gzip ~85KB), `today-roulette.ait` (~3.6MB)

### 문서
- [x] `docs/01-overview.md` — 프로젝트 개요
- [x] `docs/02-mvp-spec.md` — MVP 기능 명세
- [x] `docs/03-data-dictionary.md` — 데이터 사전
- [x] `docs/04-apps-in-toss-checklist.md` — 배포 체크리스트
- [x] `docs/05-ad-flow.md` — 광고 재추첨 플로우
- [x] `docs/06-future-supabase-schema.md` — v2 DB 스키마
- [x] `docs/08-ait-build-guide.md` — AIT 빌드 가이드
- [x] `docs/09-fun-and-revisit-ideas.md` — 재미 요소·재방문 유도 아이디어 (문서만, 코드 미적용)

---

## 📋 남은 작업 (v2)

### 기능 개선
- [ ] 광고 승인 받은 뒤 광고 다시 켜기 ([방법](./05-ad-flow.md))
- [ ] Supabase 연동 (크로스 디바이스 기록 동기화)
- [ ] 광고 완료 서버 검증 (Edge Function)
- [ ] 소셜 공유 실제 구현 (AIT Share API)
- [ ] 결과 즐겨찾기

### UX 개선
- [x] 재미·재방문 요소 1차 적용 (v1.7.0) — 남은 💡 아이디어는 [09-fun-and-revisit-ideas.md](./09-fun-and-revisit-ideas.md) 참고 (결과별 별명, 결과 표정, 도감 전체 화면, 컨페티 등)
- [ ] 로딩 스켈레톤 UI
- [ ] 결과 화면 입장 애니메이션 강화
- [ ] 룰렛 휠 햅틱 피드백 (AIT Haptics API)

### 운영
- [ ] 에러 추적 (Sentry 등)
- [ ] 분석 이벤트 (AIT Analytics)
- [ ] A/B 테스트 결과 문구

---

## 빌드 결과 기록

| 날짜 | 버전 | 빌드 시간 | JS (gzip) | CSS (gzip) |
|------|------|-----------|-----------|-----------|
| 2026-04-27 | 1.0.0 | 4.77s | ~80KB | ~1KB |
| 2026-04-27 | 1.1.0 | 3.61s | ~81KB | ~1KB |
| 2026-11-16 | 1.7.0 | 13.2s | ~101KB (앱 49KB + vendor 52KB) | ~1KB |
| 2026-12-22 | 1.8.0 | 10.2s | ~101KB (앱 49KB + vendor 52KB) | ~1KB |
