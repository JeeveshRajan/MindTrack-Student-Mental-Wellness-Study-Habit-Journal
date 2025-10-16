import { useState } from 'react';
import { useJournalStore } from '../../utils/store';
import { z } from 'zod';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const entrySchema = z.object({
  date: z.string(),
  studyHours: z.number().min(0).max(24),
  breakMinutes: z.number().min(0).max(600),
  sleepHours: z.number().min(0).max(24),
  stressLevel: z.number().min(1).max(10),
  focusLevel: z.number().min(1).max(10),
  reflection: z.string().max(2000).optional().default(''),
  optInShare: z.boolean().optional().default(false),
});

export function DailyTrackerPage() {
  const { addOrUpdateEntry, getEntryByDate } = useJournalStore();
  const today = new Date().toISOString().slice(0, 10);
  const existing = getEntryByDate(today);
  const [form, setForm] = useState({
    date: today,
    studyHours: existing?.studyHours ?? 0,
    breakMinutes: existing?.breakMinutes ?? 0,
    sleepHours: existing?.sleepHours ?? 0,
    stressLevel: existing?.stressLevel ?? 5,
    focusLevel: existing?.focusLevel ?? 5,
    reflection: existing?.reflection ?? '',
    optInShare: existing?.optInShare ?? false,
  });
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = entrySchema.safeParse({
      ...form,
      studyHours: Number(form.studyHours),
      breakMinutes: Number(form.breakMinutes),
      sleepHours: Number(form.sleepHours),
      stressLevel: Number(form.stressLevel),
      focusLevel: Number(form.focusLevel),
    });
    if (!parsed.success) {
      setError('Please check your inputs.');
      return;
    }
    addOrUpdateEntry(parsed.data);
    setError(null);
    alert('Saved your log for today!');
  }

  return (
    <div className="card">
      <h2>Daily Study & Wellness Tracker</h2>
      <form onSubmit={onSubmit} className="grid">
        <label>
          Date
          <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
        </label>
        <label>
          Study Hours
          <input type="number" min={0} max={24} value={form.studyHours}
                 onChange={e => setForm(f => ({ ...f, studyHours: Number(e.target.value) }))} />
        </label>
        <label>
          Break (minutes)
          <input type="number" min={0} max={600} value={form.breakMinutes}
                 onChange={e => setForm(f => ({ ...f, breakMinutes: Number(e.target.value) }))} />
        </label>
        <label>
          Sleep Hours
          <input type="number" min={0} max={24} value={form.sleepHours}
                 onChange={e => setForm(f => ({ ...f, sleepHours: Number(e.target.value) }))} />
        </label>
        <label>
          Stress (1-10)
          <input type="number" min={1} max={10} value={form.stressLevel}
                 onChange={e => setForm(f => ({ ...f, stressLevel: Number(e.target.value) }))} />
        </label>
        <label>
          Focus (1-10)
          <input type="number" min={1} max={10} value={form.focusLevel}
                 onChange={e => setForm(f => ({ ...f, focusLevel: Number(e.target.value) }))} />
        </label>
        <label className="full">
          Reflection (Markdown supported)
          <textarea rows={6} value={form.reflection}
                    onChange={e => setForm(f => ({ ...f, reflection: e.target.value }))} />
        </label>
        <label className="row">
          <input type="checkbox" checked={form.optInShare}
                 onChange={e => setForm(f => ({ ...f, optInShare: e.target.checked }))} />
          Allow mentor to view anonymized reflection
        </label>
        <div className="row">
          <button type="button" onClick={() => setPreview(p => !p)}>{preview ? 'Edit' : 'Preview'}</button>
          <button type="submit">Save</button>
        </div>
      </form>
      {error && <p className="error">{error}</p>}
      {preview && (
        <div className="preview">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{form.reflection || '*No reflection*'}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}


