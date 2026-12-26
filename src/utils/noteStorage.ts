import type { Note } from '../types';
import { migrateUtcKey } from './dateKey';

export const STORAGE_KEY = 'wall-calendar-notes-v2';
export const LEGACY_STORAGE_KEY = 'wall-calendar-notes';

type ReadableStorage = Pick<Storage, 'getItem'>;

function parseNotes(raw: string): Note[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? (value as Note[]) : [];
  } catch {
    return [];
  }
}

/** Reads saved notes, converting notes saved by the old UTC-keyed version. */
export function loadNotes(storage: ReadableStorage): Note[] {
  const current = storage.getItem(STORAGE_KEY);
  if (current !== null) return parseNotes(current);

  const legacy = storage.getItem(LEGACY_STORAGE_KEY);
  if (legacy === null) return [];

  return parseNotes(legacy).map((note) =>
    note.date ? { ...note, date: migrateUtcKey(note.date) } : note,
  );
}
