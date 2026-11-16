import { getRecentDaysKST, getTodayKST } from '../utils/date';
import { getResultEmoji } from '../data/emojis';
import type { RoulettePlayRecord } from '../types';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

function weekdayOf(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

interface WeeklyCalendarProps {
  records: RoulettePlayRecord[];
}

/** 최근 7일을 이모지로 보여주는 달력 (돌린 날은 결과 이모지, 안 돌린 날은 ❓) */
export function WeeklyCalendar({ records }: WeeklyCalendarProps) {
  const today = getTodayKST();
  const days = getRecentDaysKST(7).reverse(); // 오래된 날 → 오늘
  const byDate = new Map(records.map((r) => [r.date, r]));
  const doneCount = days.filter((d) => {
    const r = byDate.get(d);
    return r?.isFinalized && r.finalResult;
  }).length;

  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid #E5E8EB',
        borderRadius: '14px',
        padding: '14px 12px',
        marginBottom: '16px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        {days.map((date) => {
          const r = byDate.get(date);
          const emoji = r?.isFinalized && r.finalResult ? getResultEmoji(r.finalResult.result_key) : '❓';
          const isToday = date === today;
          return (
            <div key={date} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ fontSize: '11px', color: isToday ? '#3182F6' : '#8B95A1', fontWeight: isToday ? 700 : 400 }}>
                {weekdayOf(date)}
              </div>
              <div style={{ fontSize: '22px', marginTop: '4px', opacity: emoji === '❓' ? 0.35 : 1 }}>{emoji}</div>
            </div>
          );
        })}
      </div>
      {doneCount === 7 && (
        <p style={{ textAlign: 'center', fontSize: '13px', fontWeight: 700, color: '#F5A623', margin: '10px 0 0' }}>
          🏅 이번 주 개근!
        </p>
      )}
    </div>
  );
}
