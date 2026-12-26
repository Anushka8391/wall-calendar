import { addMonths } from 'date-fns';
import { describe, expect, it } from 'vitest';
import { fromDateKey, migrateUtcKey, toDateKey } from '../src/utils/dateKey';
import { loadNotes, LEGACY_STORAGE_KEY, STORAGE_KEY } from '../src/utils/noteStorage';
import { getCalendarDays } from '../src/utils/calendar';

// Run in India time, where the UTC-key bug appeared.
process.env.TZ = 'Asia/Kolkata';

const storage = (data: Record<string, string>) => ({
  getItem: (key: string) => data[key] ?? null,
});

describe('date keys', () => {
  it('keeps the clicked day, and round-trips it', () => {
    const clicked = new Date(2026, 3, 10); // 10 April, local midnight
    expect(toDateKey(clicked)).toBe('2026-04-10');
    expect(fromDateKey('2026-04-10').getDate()).toBe(10);
  });

  it('converts a key written by the old UTC scheme', () => {
    const oldKey = new Date(2026, 3, 10).toISOString().slice(0, 10);
    expect(oldKey).toBe('2026-04-09');
    expect(migrateUtcKey(oldKey)).toBe('2026-04-10');
  });
});

describe('loadNotes', () => {
  const note = { id: 'a', text: 'x', date: '2026-04-09', createdAt: '2026-04-09T00:00:00Z' };

  it('migrates legacy notes once', () => {
    expect(loadNotes(storage({ [LEGACY_STORAGE_KEY]: JSON.stringify([note]) }))[0].date).toBe('2026-04-10');
  });

  it('leaves current notes alone and survives bad JSON', () => {
    expect(loadNotes(storage({ [STORAGE_KEY]: JSON.stringify([note]) }))[0].date).toBe('2026-04-09');
    expect(loadNotes(storage({ [STORAGE_KEY]: 'not json' }))).toEqual([]);
  });
});

describe('calendar', () => {
  it('builds whole weeks covering the month', () => {
    const days = getCalendarDays(new Date(2026, 1, 1));
    expect(days.length % 7).toBe(0);
    expect(days.filter((d) => d.getMonth() === 1)).toHaveLength(28);
  });

  it('does not skip February when stepping from 31 January', () => {
    expect(addMonths(new Date(2026, 0, 31), 1).getMonth()).toBe(1);
  });
});
