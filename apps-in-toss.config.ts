/**
 * apps-in-toss.config.ts
 * Apps in Toss WebView 미니앱 설정 파일 (@apps-in-toss/web-framework v3.x)
 *
 * [심사 제출 전 확인 사항]
 * - brand.icon 등 노출 정보는 v3부터 Toss 파트너 콘솔에서 직접 관리해요.
 * - brand.primaryColor: 디자인 확정 후 변경 가능
 */
import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'today-roulette',

  brand: {
    primaryColor: '#3182F6'
  },

  webBundleDir: 'dist',
  permissions: [],

  // 앱 내 뒤로가기 버튼으로 히스토리 백 / 앱 종료를 처리
  navigationBar: {
    withBackButton: false,
  }
});
