import { sleepTimerEndsAt } from '../SleepTimer';

describe('sleepTimerEndsAt', () => {
  const now = new Date(2026, 11, 8, 14, 37, 20).getTime();

  it('suma los minutos elegidos', () => {
    expect(sleepTimerEndsAt(30, now) - now).toBe(30 * 60_000);
    expect(sleepTimerEndsAt(60, now) - now).toBe(60 * 60_000);
  });

  it('"Al terminar la hora" va a la siguiente hora en punto', () => {
    expect(new Date(sleepTimerEndsAt('end-of-hour', now))).toEqual(
      new Date(2026, 11, 8, 15, 0, 0),
    );
  });

  it('cruza la medianoche', () => {
    const late = new Date(2026, 11, 8, 23, 50).getTime();
    expect(new Date(sleepTimerEndsAt('end-of-hour', late))).toEqual(
      new Date(2026, 11, 9, 0, 0, 0),
    );
  });
});
