import { useJournalStore } from '../../utils/store';
import { computeInsights, computeStreak } from '../../utils/insights';

export function InsightsPage() {
  const { entries } = useJournalStore();
  const streak = computeStreak(entries);
  const insights = computeInsights(entries);

  return (
    <div className="card">
      <h2>Insights & Motivation</h2>
      {streak.currentStreakDays > 0 && (
        <div className="banner">🔥 {streak.message}</div>
      )}
      <ul>
        {insights.length === 0 ? (
          <li>Not enough data yet. Log for at least 7 days.</li>
        ) : (
          insights.map((t, i) => <li key={i}>{t}</li>)
        )}
      </ul>
    </div>
  );
}


