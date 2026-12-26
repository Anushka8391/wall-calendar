import { useState, useCallback, useEffect } from 'react';
import { addMonths, addYears, isSameDay, isSameMonth, subMonths, subYears } from 'date-fns';

type Direction = 'forward' | 'backward';

export function useMonthTransition(initial: Date) {
  const [currentMonth, setCurrentMonth] = useState(initial);
  const [direction, setDirection]       = useState<Direction>('forward');
  const [animKey, setAnimKey]           = useState(0); // forces remount on change

  const goForward = useCallback(() => {
    setDirection('forward');
    setCurrentMonth((prev) => addMonths(prev, 1));
    setAnimKey((k) => k + 1);
  }, []);

  const goBackward = useCallback(() => {
    setDirection('backward');
    setCurrentMonth((prev) => subMonths(prev, 1));
    setAnimKey((k) => k + 1);
  }, []);

  const goNextYear = useCallback(() => {
    setDirection('forward');
    setCurrentMonth((prev) => addYears(prev, 1));
    setAnimKey((k) => k + 1);
  }, []);

  const goPrevYear = useCallback(() => {
    setDirection('backward');
    setCurrentMonth((prev) => subYears(prev, 1));
    setAnimKey((k) => k + 1);
  }, []);

  // When the real date changes, re-render so "today" moves. The visible month
  // only follows if the user was looking at the month that just ended.
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      if (isSameDay(now, today)) return;
      setCurrentMonth((prev) => (isSameMonth(prev, today) ? now : prev));
      setToday(now);
    }, 60000);

    return () => clearInterval(interval);
  }, [today]);

  return {
    currentMonth,
    direction,
    animKey,
    goForward,
    goBackward,
    goNextYear,
    goPrevYear,
  };
}