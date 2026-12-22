# AIT 빌드 가이드

> Apps in Toss WebView 미니앱 배포용 `.ait` 아티팩트 빌드 방법

---

## 사전 요구사항

| 항목 | 버전 |
|------|------|
| Node.js | 18 이상 |
| @apps-in-toss/web-framework | **3.1.0 이상** (현재: 3.4.0) — 토스가 권장하는 최소 버전이에요 |

> `@apps-in-toss/web-framework`는 우리 앱이 토스 앱 안에서 움직일 수 있게 도와주는 "도구 상자(SDK)"예요. 토스가 새 기능을 추가하거나 보안을 강화하면 이 도구 상자의 버전도 올라가고, 우리도 그에 맞춰 최신 버전으로 맞춰줘야 해요.

의존성 설치:
```bash
pnpm install
```

---

## 일반 웹 빌드 (개발/미리보기)

```bash
pnpm run build
```
- TypeScript 타입 체크 → Vite 프로덕션 빌드 → AIT 빌드 순으로 실행
- 출력: `dist/` 폴더, `today-roulette.ait` 파일

---

## AIT 빌드 (.ait 아티팩트)

```bash
pnpm run build:ait
```

> `.ait` 파일은 우리 앱을 토스 앱 안에 넣을 수 있는 하나의 "상자"라고 생각하면 돼요. 이 상자를 토스에 올리면(배포하면) 사람들이 토스 앱에서 우리 미니앱을 쓸 수 있어요.

> **주의**: `build:ait`는 이미 만들어진 `dist/` 폴더를 상자에 담기만 해요. `dist/` 폴더가 없으면 먼저 `pnpm run build` 또는 `vite build`로 웹 빌드를 만들어야 해요.

내부적으로 다음 순서로 동작합니다:
1. `dist/` 폴더(이미 빌드된 웹 결과물)를 확인
2. `apps-in-toss.config.ts` 설정을 읽어서 `.ait` 패키지 생성

성공 시 프로젝트 루트에 **`today-roulette.ait`** 파일이 생성됩니다.

### 출력 예시

```
◆  앱인토스 빌드가 완료되었습니다. (today-roulette.ait)
●  deploymentId: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

`pnpm run build`(일반 웹 빌드)를 실행하면 타입 체크 → Vite 빌드 → AIT 빌드가 순서대로 자동 실행돼서 `.ait` 파일까지 한 번에 만들어져요.

---

## 광고 환경 설정

광고 승인을 받기 전이라 **지금은 광고가 꺼져 있어요.** 아래처럼 그냥 빌드하면 광고 없는 앱이 만들어져요.

```bash
pnpm run build
```

승인을 받은 뒤 광고를 켜려면 `.env.local` 파일에 이렇게 적고 다시 빌드해요.

```
VITE_ADS_ENABLED=true
VITE_AD_ENV=production
```

| 설정 | 값 | 동작 |
|----|----|------|
| `VITE_ADS_ENABLED` | `true` | 광고 켜기 |
| | 그 외 / 안 적음 | 광고 끄기, 무료 재추첨 (기본) |
| `VITE_AD_ENV` | `test` | 토스 공식 테스트 광고 사용 |
| | `production` | 진짜 광고 사용 |
| | 안 적음 | 개발 중엔 테스트 광고, 배포용 빌드엔 진짜 광고 |

> `VITE_AD_ENV`는 광고가 켜져 있을 때만 의미가 있어요. 자세한 설명은 [05-ad-flow.md](./05-ad-flow.md)에 있어요.

진짜 광고 ID: `ait.v2.live.e5638822a9304075`

---

## 배포

빌드 완료된 `.ait` 파일을 AIT CLI로 배포합니다:

```bash
# API 키 등록 (최초 1회)
node_modules/@apps-in-toss/web-framework/bin/ait.js token add

# 배포
node_modules/@apps-in-toss/web-framework/bin/ait.js deploy
```

또는 `ait.ps1`을 직접 실행:
```powershell
.\node_modules\.bin\ait.ps1 deploy
```

---

## 설정 파일

> SDK 3.x부터 설정 파일 이름이 `granite.config.ts` → **`apps-in-toss.config.ts`** 로 바뀌었어요. (도구가 새 버전이 되면서 이름표도 같이 바뀐 거예요!)

`apps-in-toss.config.ts`에서 앱 메타정보를 관리합니다:

| 필드 | 설명 | 현재 값 |
|------|------|---------|
| `appName` | AIT 콘솔 앱 ID | `today-roulette` |
| `brand.primaryColor` | 브랜드 컬러 | `#3182F6` |
| `webBundleDir` | 빌드 결과물 폴더 | `dist` |
| `permissions` | 앱이 사용하는 권한 목록 | `[]` (없음) |
| `navigationBar.withBackButton` | 네비게이션 뒤로가기 버튼 | `false` |

> **주의**: 앱 아이콘/노출명은 SDK 3.x부터 설정 파일이 아니라 Toss 파트너 콘솔에서 직접 등록·관리해요. 심사 제출 전 콘솔에서 실제 아이콘을 업로드했는지 꼭 확인하세요.

---

## 주의사항

- `.ait` 파일은 `.gitignore`에 의해 저장소에서 제외됩니다 (용량 큰 바이너리)
- `build:ait` 스크립트는 이미 만들어진 `dist/`를 상자(.ait)에 담기만 해요. `pnpm run build`를 쓰면 웹 빌드부터 AIT 빌드까지 한 번에 실행돼요
- Windows에서 빌드 실행 시 Node.js 경고(`DEP0190`)는 무시해도 됩니다
- PowerShell에서 "스크립트를 실행할 수 없으므로" 오류가 나오면 `pnpm` 대신 `pnpm.cmd`라고 써요 (예: `pnpm.cmd run build`)
- `Cannot find module @rollup/rollup-win32-arm64-msvc` 오류가 나오면 `node`로 직접 실행하지 말고 `pnpm.cmd run build`나 `pnpm.cmd exec vite`처럼 pnpm으로 실행해요. 컴퓨터에 종류가 다른 Node.js가 함께 있을 때 생길 수 있어요
