/** Minutos, o 'end-of-hour' para detener al llegar a la siguiente hora en punto. */
export type SleepTimerOption = 15 | 30 | 45 | 60 | 'end-of-hour';

export const SLEEP_TIMER_OPTIONS: readonly SleepTimerOption[] = [
  15,
  30,
  45,
  60,
  'end-of-hour',
];

export type SleepTimer = { option: SleepTimerOption; endsAt: number };

/** Momento (ms) en que debe detenerse la radio. */
export function sleepTimerEndsAt(
  option: SleepTimerOption,
  now: number = Date.now(),
): number {
  if (option === 'end-of-hour') {
    const next = new Date(now);
    next.setHours(next.getHours() + 1, 0, 0, 0);
    return next.getTime();
  }
  return now + option * 60_000;
}
