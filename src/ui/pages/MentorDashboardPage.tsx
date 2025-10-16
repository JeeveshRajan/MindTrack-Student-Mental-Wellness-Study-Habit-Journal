import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useJournalStore } from '../../utils/store';

export function MentorDashboardPage() {
  const { entries, addMentorNote } = useJournalStore();
  const shared = entries.filter(e => e.optInShare && e.reflection);

  return (
    <div className="card">
      <h2>Mentor Dashboard (Anonymized)</h2>
      {shared.length === 0 && <p>No shared reflections yet.</p>}
      <ul className="list">
        {shared.map(e => (
          <li key={e.date} className="item">
            <div className="meta">
              <strong>{e.date}</strong> · Focus {e.focusLevel}/10 · Stress {e.stressLevel}/10
            </div>
            <div className="reflection">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{e.reflection!}</ReactMarkdown>
            </div>
            <form onSubmit={(ev) => {
              ev.preventDefault();
              const fd = new FormData(ev.currentTarget as HTMLFormElement);
              const note = String(fd.get('note') || '');
              if (note.trim()) addMentorNote(e.date, note.trim());
              (ev.currentTarget as HTMLFormElement).reset();
            }} className="row">
              <input name="note" placeholder="Add a positive comment or suggestion" />
              <button type="submit">Add</button>
            </form>
            {e.mentorNotes && e.mentorNotes.length > 0 && (
              <ul className="notes">
                {e.mentorNotes.map((n, i) => <li key={i}>{n}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}


