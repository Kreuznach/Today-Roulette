import { useEffect, useState } from 'react';
import { ROULETTE_RESULTS } from '../data/results';
import { loadFunStats, getCurrentStreak } from '../storage/funStatsStorage';
import {
  getGreeting,
  getWeekdayLine,
  getStreakPraise,
  getCollectionPraise,
  STREAK_RESET_LINE,
} from '../data/funTexts';
import { formatRemaining, getMsUntilMidnightKST, getNowPartsKST } from '../utils/date';

export const TOTAL_COLLECTION = Object.values(ROULETTE_RESULTS).reduce(
  (sum, items) => sum + items.length,
  0,
);

const chipStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  padding: '4px 10px',
  borderRadius: '20px',
  fontSize: '12px',
  fontWeight: 600,
} as const;

/** 홈 헤더 아래 작은 칩: 🔥 연속 방문 / 📖 도감 */
export function FunStatsBar() {
  const [stats] = useState(loadFunStats);
  const streak = getCurrentStreak(stats);

  return (
    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '10px' }}>
      {streak > 0 && (
        <span style={{ ...chipStyle, background: '#FFF0F0', color: '#F04452' }}>
          🔥 {streak}일 연속 방문 중
        </span>
      )}
      <span style={{ ...chipStyle, background: '#F3EAFF', color: '#9B4FF4' }}>
        📖 도감 {stats.collected.length} / {TOTAL_COLLECTION}
      </span>
    </div>
  );
}

/** 오늘 아직 안 돌린 날: 시간대·요일 인사말 (처음이면 사용 방법 안내) */
export function TodayGreeting() {
  const [stats] = useState(loadFunStats);
  const { hour, weekday } = getNowPartsKST();
  const isFirstVisit = stats.collected.length === 0;
  const hasLostStreak = stats.bestStreak > 0 && getCurrentStreak(stats) === 0;

  return (
    <div
      style={{
        background: '#FFFBEA',
        border: '1px solid #FFE9A8',
        borderRadius: '12px',
        padding: '14px 16px',
        marginBottom: '12px',
      }}
    >
      <p style={{ fontSize: '14px', fontWeight: 700, color: '#191F28', margin: 0 }}>
        {getGreeting(hour)}
      </p>
      <p style={{ fontSize: '13px', color: '#6B7684', margin: '4px 0 0', lineHeight: 1.5 }}>
        {getWeekdayLine(weekday)}
      </p>
      {isFirstVisit ? (
        <p style={{ fontSize: '13px', color: '#6B7684', margin: '10px 0 0', lineHeight: 1.7 }}>
          👋 처음 오셨네요!
          <br />
          1️⃣ 궁금한 주제를 고르고 2️⃣ 룰렛을 돌리고 3️⃣ 오늘 하루 가볍게 참고해 보세요
        </p>
      ) : (
        hasLostStreak && (
          <p style={{ fontSize: '12px', color: '#8B95A1', margin: '8px 0 0' }}>
            {STREAK_RESET_LINE}
          </p>
        )
      )}
    </div>
  );
}

/** 오늘 결과를 확정한 날: 자정까지 남은 시간 */
export function MidnightCountdown() {
  const [remaining, setRemaining] = useState(getMsUntilMidnightKST);

  useEffect(() => {
    const timer = setInterval(() => setRemaining(getMsUntilMidnightKST()), 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p style={{ fontSize: '13px', color: '#6B7684', margin: '0 0 20px' }}>
      ⏳ 새 룰렛까지 <strong style={{ color: '#3182F6' }}>{formatRemaining(remaining)}</strong> 남았어요
    </p>
  );
}

/** 최종 결과 화면: 연속 방문 + 도감 칭찬 카드 */
export function FunStatsPraise() {
  const [stats] = useState(loadFunStats);
  const streak = getCurrentStreak(stats);

  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid #E5E8EB',
        borderRadius: '14px',
        padding: '14px 18px',
        marginBottom: '16px',
      }}
    >
      <p style={{ fontSize: '14px', fontWeight: 600, color: '#191F28', margin: 0 }}>
        🔥 {getStreakPraise(streak)}
      </p>
      <p style={{ fontSize: '13px', color: '#6B7684', margin: '6px 0 0' }}>
        📖 도감 {stats.collected.length} / {TOTAL_COLLECTION} · {getCollectionPraise(stats.collected.length, TOTAL_COLLECTION)}
      </p>
    </div>
  );
}
