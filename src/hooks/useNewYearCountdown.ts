import { useEffect, useState } from 'react';

// Target: 1 January 2027, 00:00:00 Asia/Kolkata (UTC+05:30)
export const NEW_YEAR_TARGET_ISO = '2027-01-01T00:00:00+05:30';
export const NEW_YEAR_TARGET_MS = Date.parse(NEW_YEAR_TARGET_ISO);

export interface CountdownSnapshot {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
  totalRemainingMs: number;
}

function calculateSnapshot(targetMs: number, nowMs: number): CountdownSnapshot {
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
      totalRemainingMs: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: false,
    totalRemainingMs: diff,
  };
}

export function useNewYearCountdown(
  targetMs: number = NEW_YEAR_TARGET_MS
): CountdownSnapshot {
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(() =>
    calculateSnapshot(targetMs, Date.now())
  );

  useEffect(() => {
    const tick = () => {
      setSnapshot(calculateSnapshot(targetMs, Date.now()));
    };

    tick();
    const intervalId = window.setInterval(tick, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [targetMs]);

  return snapshot;
}
