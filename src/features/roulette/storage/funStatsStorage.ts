import type { RoulettePlayRecord } from '../types';
import { getTodayKST } from '../utils/date';
import { loadHistory } from './rouletteStorage';

const KEY_FUN_STATS = 'roulette_fun_stats';

/** 연속 방문과 도감(모은 결과) 정보 */
export interface FunStats {
  collected: string[]; // 지금까지 만난 result_key 목록 (도감)
  streak: number; // lastDate 까지 이어진 연속 일수
  bestStreak: number;
  lastDate: string | null; // 마지막으로 결과를 확정한 KST 날짜
  lastNew: { date: string; key: string } | null; // 가장 최근 "새로운 칸 발견"
}

const EMPTY_STATS: FunStats = {
  collected: [],
  streak: 0,
  bestStreak: 0,
  lastDate: null,
  lastNew: null,
};

function shiftDay(dateStr: string, diff: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d) + diff * 86400000);
  const mm = String(t.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(t.getUTCDate()).padStart(2, '0');
  return `${t.getUTCFullYear()}-${mm}-${dd}`;
}

function saveStats(stats: FunStats): void {
  try {
    localStorage.setItem(KEY_FUN_STATS, JSON.stringify(stats));
  } catch {
    // 저장 실패 시 무시
  }
}

/** 이미 쌓인 기록(history)으로 처음 한 번 도감/연속 일수를 만들어 준다 */
function buildFromHistory(): FunStats {
  const history = loadHistory().filter((r) => r.isFinalized && r.finalResult);
  if (history.length === 0) return { ...EMPTY_STATS };

  const dates = new Set(history.map((r) => r.date));
  const lastDate = [...dates].sort().pop() as string;
  let streak = 0;
  for (let d = lastDate; dates.has(d); d = shiftDay(d, -1)) streak++;

  const collected = Array.from(
    new Set(history.map((r) => (r.finalResult as NonNullable<typeof r.finalResult>).result_key)),
  );
  return { collected, streak, bestStreak: streak, lastDate, lastNew: null };
}

export function loadFunStats(): FunStats {
  try {
    const raw = localStorage.getItem(KEY_FUN_STATS);
    if (raw) return { ...EMPTY_STATS, ...(JSON.parse(raw) as Partial<FunStats>) };
  } catch {
    // 손상된 데이터는 새로 만든다
  }
  const built = buildFromHistory();
  saveStats(built);
  return built;
}

/** 오늘 기준으로 아직 이어지고 있는 연속 일수 (어제까지 했으면 유지, 그 전이면 0) */
export function getCurrentStreak(stats: FunStats): number {
  if (!stats.lastDate) return 0;
  const today = getTodayKST();
  return stats.lastDate === today || stats.lastDate === shiftDay(today, -1) ? stats.streak : 0;
}

/** 결과가 확정될 때 한 번 호출: 도감에 추가하고 연속 일수를 갱신한다 */
export function recordFinalized(record: RoulettePlayRecord): void {
  if (!record.finalResult) return;
  const stats = loadFunStats();
  const key = record.finalResult.result_key;

  if (!stats.collected.includes(key)) {
    stats.collected.push(key);
    stats.lastNew = { date: record.date, key };
  }

  if (stats.lastDate !== record.date) {
    stats.streak = stats.lastDate === shiftDay(record.date, -1) ? stats.streak + 1 : 1;
    stats.lastDate = record.date;
  }
  stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
  saveStats(stats);
}

/** 오늘 처음 만난 칸인지 */
export function isNewDiscoveryToday(stats: FunStats, resultKey: string): boolean {
  return stats.lastNew?.date === getTodayKST() && stats.lastNew.key === resultKey;
}
