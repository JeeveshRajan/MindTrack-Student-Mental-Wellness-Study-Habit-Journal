import { useJournalStore } from '../../utils/store';
import { DayHeatmap } from '../widgets/DayHeatmap';
import { exportMonthPdf } from '../../utils/exportPdf';

export function TimelinePage() {
  const { entries } = useJournalStore();

  return (
    <div className="card">
      <h2>Timeline & Archive</h2>
      <div className="row">
        <button onClick={() => exportMonthPdf(new Date())}>Export current month PDF</button>
      </div>
      <DayHeatmap entries={entries} />
      <ul className="list compact">
        {entries.map(e => (
          <li key={e.date}>
            <strong>{e.date}</strong> · Study {e.studyHours}h · Sleep {e.sleepHours}h · Focus {e.focusLevel}/10
          </li>
        ))}
      </ul>
    </div>
  );
}


