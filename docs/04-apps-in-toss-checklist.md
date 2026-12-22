# Apps in Toss 배포 체크리스트

## apps-in-toss.config.ts 설정

> SDK 3.x부터 설정 파일 이름이 `granite.config.ts`에서 `apps-in-toss.config.ts`로 바뀌었어요.

```typescript
export default defineConfig({
  appName: 'today-roulette',
  brand: {
    primaryColor: '#3182F6',
  },
  webBundleDir: 'dist',
  permissions: [],
  navigationBar: {
    withBackButton: false,
  },
});
```

## 배포 전 체크리스트

### 환경변수 (앱에게 알려주는 설정 쪽지)

꼭 넣어야 하는 값은 없어요. 아무것도 안 적으면 **광고가 꺼진 상태**로 빌드돼요.

| 변수 | 설명 | 안 적으면? |
|------|------|------|
| `VITE_ADS_ENABLED` | 광고 전체 스위치. `true`일 때만 켜져요 | 광고 꺼짐 |
| `VITE_AD_ENV` | 광고가 켜졌을 때 어떤 광고를 쓸지 (`test` / `production`) | 개발 중엔 테스트 광고, 배포용 빌드엔 진짜 광고 |

> 예시는 `.env.example`에 있어요. 내 컴퓨터에서만 쓸 값은 `.env.local`에 적어요 (git에 올라가지 않아요).

### 광고를 끈 채로 낼 때 (지금)

- [ ] `.env.local`이나 터미널에 `VITE_ADS_ENABLED=true`가 남아 있지 않은지 확인
- [ ] 결과 화면 버튼에 "광고"라는 말이 없는지 확인
- [ ] "한 번 더 돌리기"를 누르면 광고 없이 룰렛으로 가는지 확인

### AIT SDK 연동 확인 (광고를 켤 때만)

- [ ] `GoogleAdMob.loadAppsInTossAdMob.isSupported()` 로 AIT 환경 여부 확인
- [ ] `loadAppsInTossAdMob({ options, onEvent, onError })` 호출 테스트
- [ ] `showAppsInTossAdMob({ options, onEvent, onError })` — `userEarnedReward` / `dismissed` / `failedToShow` 이벤트 처리

### WebView 호환성

- [ ] `HashRouter` 사용 (`BrowserRouter` 대신) — WebView history API 제한 대응
- [ ] `viewport` meta — `width=device-width, initial-scale=1, viewport-fit=cover`
- [ ] `safe-area-inset-*` CSS env 변수 적용 확인
- [ ] `overscroll-behavior: none` — 당겨서 새로고침 방지

### 빌드 확인

- [ ] `pnpm run build` 오류 없음
- [ ] `dist/` 폴더 생성 확인
- [ ] JS 총 gzip 크기 < 300KB 권장

### 기능 검증

- [ ] 당일 1회 제한 동작 (KST 자정 기준)
- [ ] 카테고리 선택 → 룰렛 스핀 → 결과 흐름
- [ ] 재추첨은 하루 1번만 되고, 두 번째 결과가 최종 결과로 저장되는지 확인
- [ ] (광고를 켤 때만) 광고를 중간에 닫으면 원래 결과가 남는지 확인
- [ ] 히스토리 기록 7일 조회
- [ ] localStorage 날짜 만료 처리

## 빌드 명령어

```bash
# 개발 서버
pnpm dev

# 타입 체크만
pnpm run typecheck

# 프로덕션 빌드
pnpm run build

# 빌드 미리보기
pnpm run preview
```
