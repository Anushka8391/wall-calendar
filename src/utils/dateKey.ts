import { format, parseISO } from 'date-fns';

/**
 * Calendar days are stored as `yyyy-MM-dd` in the user's local time.
 * `toISOString()` must not be used here: it converts to UTC, which moves a
 * local midnight to the previous day east of Greenwich (for example India).
 */
export function toDateKey(day: Date): string {
  return format(day, 'yyyy-MM-dd');
}

/** Parses a date key as local midnight (`new Date(key)` would parse it as UTC). */
export function fromDateKey(key: string): Date {
  return parseISO(key);
}

/**
 * Converts a key written by the old `toISOString()` scheme back to the day the
 * user actually clicked: the local midnight whose UTC date equals the key.
 */
export function migrateUtcKey(key: string): string {
  const [year, month, date] = key.split('-').map(Number);
  for (const offset of [0, 1, -1]) {
    const day = new Date(year, month - 1, date + offset);
    if (day.toISOString().slice(0, 10) === key) return toDateKey(day);
  }
  return key;
}
