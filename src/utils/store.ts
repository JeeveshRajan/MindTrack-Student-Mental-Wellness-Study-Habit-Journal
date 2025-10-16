import { create } from 'zustand';

export type JournalEntry = {
  date: string; // YYYY-MM-DD
  studyHours: number;
  breakMinutes: number;
  sleepHours: number;
  stressLevel: number; // 1-10
  focusLevel: number; // 1-10
  reflection?: string;
  optInShare?: boolean;
  mentorNotes?: string[];
};

type JournalState = {
  entries: JournalEntry[];
  addOrUpdateEntry: (entry: JournalEntry) => void;
  getEntryByDate: (date: string) => JournalEntry | undefined;
  addMentorNote: (date: string, note: string) => void;
};

const STORAGE_KEY = 'mindtrack.entries.v1';

function load(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as JournalEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save(entries: JournalEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export const useJournalStore = create<JournalState>((set, get) => ({
  entries: load().sort((a, b) => a.date.localeCompare(b.date)).reverse(),
  addOrUpdateEntry: (entry) => set(state => {
    const others = state.entries.filter(e => e.date !== entry.date);
    const next = [entry, ...others].sort((a, b) => a.date.localeCompare(b.date)).reverse();
    save(next);
    return { entries: next };
  }),
  getEntryByDate: (date) => get().entries.find(e => e.date === date),
  addMentorNote: (date, note) => set(state => {
    const next = state.entries.map(e => e.date === date ? { ...e, mentorNotes: [...(e.mentorNotes || []), note] } : e);
    save(next);
    return { entries: next };
  }),
}));


