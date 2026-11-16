import type { RouletteCategoryKey } from '../types';

// ─── 룰렛 연출 문구 ───────────────────────────────────────

export const SPIN_BEFORE_LINES = [
  '두구두구… 🥁 준비됐나요?',
  '12칸 중 딱 하나, 오늘의 칸!',
  '버튼을 톡! 👆',
];

export const SPIN_DURING_LINES = [
  '돌아간다 돌아간다~ 🌀',
  '어디서 멈출까… 👀',
  '숨 참고 기다리는 중… 😶',
  '룰렛이 고민하고 있어요 🤔',
];

export const SPIN_DONE_LINE = '짠! 🎉 오늘의 칸이 나왔어요';

// ─── 카테고리별 "오늘의 한 줄" (결과 카드 하단) ──────────

export const CATEGORY_TAGLINES: Record<RouletteCategoryKey, string[]> = {
  energy: ['오늘 내 배터리, 잘 충전됐나요? 🔋', '기세는 하루하루 달라져요 ⚡'],
  spending: ['지갑은 오늘도 안녕한가요? 🐷', '작은 소비도 내가 정하면 괜찮아요 💳'],
  meal: ['맛있는 한 끼가 하루를 바꿔요 🍽️', '오늘 메뉴 고민, 룰렛이 도와줬어요 🥢'],
  social: ['말 한마디가 분위기를 만들어요 💬', '눈치와 배려는 한 끗 차이 🤝'],
  mission: ['작은 도전 하나면 충분해요 🎯', '해냈다면 스스로 칭찬 한 번! 👏'],
};

/** 같은 결과는 새로고침해도 같은 문구가 나오도록 key로 고정해서 고른다 */
export function pickTagline(category: RouletteCategoryKey, seed: string): string {
  const lines = CATEGORY_TAGLINES[category];
  let sum = 0;
  for (let i = 0; i < seed.length; i++) sum += seed.charCodeAt(i);
  return lines[sum % lines.length];
}

// ─── 인사말 (시간대 / 요일) ──────────────────────────────

export function getGreeting(hour: number): string {
  if (hour >= 5 && hour < 11) return '좋은 아침이에요 ☀️';
  if (hour >= 11 && hour < 15) return '점심시간이에요 🍱';
  if (hour >= 15 && hour < 19) return '오후도 힘내요 💪';
  if (hour >= 19 && hour < 24) return '하루 마무리 시간이에요 🌙';
  return '밤이 깊었어요 🦉';
}

// 0=일 ~ 6=토
const WEEKDAY_LINES = [
  '일요일엔 느긋하게 한 판 🛋️',
  '월요일 룰렛은 특히 중요하죠 😤',
  '화요일도 파이팅! 🔥',
  '벌써 수요일! 반 왔어요 🐫',
  '목요일, 조금만 더 힘내요 🌱',
  '불금 전에 룰렛 한 판 🎉',
  '주말엔 미션 카테고리 어때요? 🎯',
];

export function getWeekdayLine(day: number): string {
  return WEEKDAY_LINES[day] ?? WEEKDAY_LINES[0];
}

// ─── 칭찬 문구 ────────────────────────────────────────────

export function getStreakPraise(streak: number): string {
  if (streak >= 14) return '2주 연속! 진짜 룰렛 마스터 👑';
  if (streak >= 7) return '일주일 개근! 대단해요 🏅';
  if (streak >= 3) return `${streak}일 연속! 작심삼일 통과 🔥`;
  if (streak === 2) return '이틀 연속! 벌써 습관이 되려나요? 🌱';
  return '오늘부터 1일! 내일도 만나요 😊';
}

export function getCollectionPraise(count: number, total: number): string {
  if (count >= total) return '🏆 도감 완성! 모든 칸을 만났어요';
  if (count >= Math.floor(total / 2)) return '절반 넘게 모았어요! 대단한데요?';
  if (count >= 10) return `도감 ${count}개 달성! 계속 모아봐요`;
  return '새로운 칸을 하나씩 모아봐요';
}

export const STREAK_RESET_LINE = '괜찮아요, 오늘부터 다시 1일 😊';
