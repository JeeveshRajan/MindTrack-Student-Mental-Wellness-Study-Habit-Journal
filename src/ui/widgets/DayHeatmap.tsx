import { JournalEntry } from '../../utils/store';
import dayjs from 'dayjs';

type Props = { entries: JournalEntry[] };

export function DayHeatmap({ entries }: Props) {
  const byDate = new Map(entries.map(e => [e.date, e] as const));
  const today = dayjs();
  const days = Array.from({ length: 35 }, (_, i) => today.subtract(i, 'day')).reverse();

  return (
    <div className="heatmap">
      {days.map(d => {
        const key = d.format('YYYY-MM-DD');
        const e = byDate.get(key);
        const score = e ? Math.min(1, (e.studyHours / 4 + e.focusLevel / 10) / 2) : 0;
        const shade = e ? Math.round(200 - score * 160) : 240;
        return <div key={key} title={`${key}${e ? `: study ${e.studyHours}h, focus ${e.focusLevel}/10` : ''}`}
                    className="cell" style={{ backgroundColor: `rgb(${shade}, ${shade}, 255)` }} />;
      })}
    </div>
  );
}


