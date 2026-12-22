# 오늘의 룰렛 — 프로젝트 개요

## 서비스 소개

**오늘의 룰렛**은 Apps in Toss WebView 기반 미니앱으로, 사용자가 매일 한 번 룰렛을 돌려 당일의 재미있는 참고 결과(에너지, 소비, 식사, 소셜, 미션 중 택1)를 받는 경험을 제공합니다.

## 핵심 가치

| 항목 | 내용 |
|------|------|
| **타깃** | Toss 앱 사용자 (전 연령, 특히 MZ 세대) |
| **플레이 주기** | 하루 1회 |
| **세션 길이** | 약 1~2분 |
| **재미 요소** | 룰렛 스핀 애니메이션과 연출 문구, 이모지 결과 카드, 🔥 연속 방문, 📖 60칸 도감, 하루 1회 재추첨(지금은 광고 없이 무료), 7일 이모지 달력 |

## 기술 스택

| 구분 | 기술 |
|------|------|
| 프레임워크 | React 18 + TypeScript |
| 빌드 도구 | Vite 5 |
| 라우팅 | React Router DOM v6 (HashRouter) |
| 상태 관리 | React hooks (useState, useEffect) |
| 영속성 | localStorage (KST 날짜 기반) |
| 광고 SDK | Apps in Toss GoogleAdMob (**지금은 꺼 둠**, [05-ad-flow.md](./05-ad-flow.md) 참고) |
| 패키지 매니저 | pnpm |

## 디렉토리 구조

```
src/
├── main.tsx                    # 앱 진입점
├── App.tsx                     # 라우트 설정 (HashRouter)
├── index.css                   # 전역 스타일 / 디자인 토큰
├── vite-env.d.ts               # Vite 환경변수 타입
├── lib/
│   └── ads.ts                  # 광고 켜기/끄기 스위치 + 광고 호출
├── features/roulette/
│   ├── types.ts                # 핵심 타입 정의
│   ├── data/
│   │   ├── categories.ts       # 5개 카테고리 메타데이터
│   │   ├── results.ts          # 60개 결과 데이터 (카테고리 × 12)
│   │   ├── emojis.ts           # 60개 결과별 이모지 (룰렛·카드·달력 공통)
│   │   └── funTexts.ts         # 재미 문구 모음 (룰렛 연출, 인사말, 칭찬)
│   ├── utils/
│   │   ├── random.ts           # 무작위 추첨, 회전각 계산
│   │   └── date.ts             # KST 날짜·시간·자정 카운트다운 유틸
│   ├── storage/
│   │   ├── rouletteStorage.ts  # localStorage CRUD (오늘 기록, 히스토리)
│   │   └── funStatsStorage.ts  # 연속 방문 + 도감 저장
│   ├── hooks/
│   │   ├── useRouletteGame.ts  # 게임 상태 중앙 관리 훅
│   │   └── useRewardAd.ts      # 광고 상태 관리 훅
│   └── components/
│       ├── CategoryCard.tsx
│       ├── RouletteWheel.tsx   # SVG 12칸 룰렛 + 스핀 애니메이션 + 연출 문구
│       ├── ResultCard.tsx      # 이모지 뱃지, 🆕 뱃지, 오늘의 한 줄
│       ├── HistoryList.tsx
│       ├── FunWidgets.tsx      # 🔥📖 칩, 인사말, 카운트다운, 칭찬 카드
│       └── WeeklyCalendar.tsx  # 최근 7일 이모지 달력
└── pages/
    ├── HomePage.tsx
    ├── CategoryPage.tsx
    ├── RoulettePage.tsx
    ├── ResultPage.tsx
    ├── FinalResultPage.tsx
    └── HistoryPage.tsx
```

## 화면 플로우

```
홈(/) → 카테고리 선택(/category) → 룰렛(/roulette) → 1차 결과(/result)
                                                              ↓              ↓
                                                    확정(/final)    재추첨 → 최종(/final)
홈(/) ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ← ←
                ↕ (언제든 이동)
          기록(/history)
```
