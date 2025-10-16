import dayjs from 'dayjs';
import type { JournalEntry } from './store';

export function computeStreak(entries: JournalEntry[]) {
  if (entries.length === 0) return { currentStreakDays: 0, message: '' };
  const byDate = new Map(entries.map(e => [e.date, true] as const));
  let d = dayjs().startOf('day');
  let streak = 0;
  while (byDate.has(d.format('YYYY-MM-DD'))) {
    streak += 1;
    d = d.subtract(1, 'day');
  }
  const message = streak > 0 ? `You're on a ${streak}-day streak! Keep it going!` : '';
  return { currentStreakDays: streak, message };
}

export function computeInsights(entries: JournalEntry[]): string[] {
  if (entries.length < 7) return [];
  const last7 = [...entries].sort((a, b) => a.date.localeCompare(b.date)).slice(-7);

  const avg = (nums: number[]) => (nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0);
  const sleepFocusPairs = last7.map(e => [e.sleepHours, e.focusLevel] as const);
  const breakStressPairs = last7.map(e => [e.breakMinutes, e.stressLevel] as const);
  const studyFocusPairs = last7.map(e => [e.studyHours, e.focusLevel] as const);

  const corr = (pairs: readonly (readonly [number, number])[]) => {
    const xs = pairs.map(p => p[0]);
    const ys = pairs.map(p => p[1]);
    const mx = avg(xs);
    const my = avg(ys);
    const num = pairs.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0);
    const den = Math.sqrt(pairs.reduce((s, x) => s + Math.pow(x[0] - mx, 2), 0) * pairs.reduce((s, y) => s + Math.pow(y[1] - my, 2), 0));
    return den === 0 ? 0 : num / den;
  };

  const insights: string[] = [];
  if (corr(sleepFocusPairs) > 0.3) {
    insights.push('You focus better after more sleep (aim 8+ hours).');
  }
  if (corr(breakStressPairs) < -0.3) {
    insights.push('Longer breaks seem to reduce stress levels.');
  }
  if (corr(studyFocusPairs) > 0.25) {
    insights.push('Consistent study hours are linked with higher focus.');
  }
  if (insights.length === 0) {
    insights.push('Keep logging daily. Patterns will emerge soon!');
  }
  return insights;
}


