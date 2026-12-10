import type { Station } from '../../../../stations';
import { usePlayerStore } from '../playerStore';

const station: Station = {
  id: 'a',
  name: 'Radio A',
  streamUrl: 'https://example.com/a',
  countryCode: 'PE',
  tags: [],
};

describe('temporizador del playerStore', () => {
  beforeEach(() => {
    usePlayerStore.getState().stop();
    usePlayerStore.getState().play(station);
    usePlayerStore.getState().engine.playbackChanged(true);
  });

  it('al vencer quita el temporizador y pausa', () => {
    usePlayerStore.getState().startSleepTimer(15);
    usePlayerStore.getState().expireSleepTimer();

    expect(usePlayerStore.getState().sleepTimer).toBeNull();
    expect(usePlayerStore.getState().status).toBe('paused');
  });

  it('vencer sin temporizador activo no pausa (p. ej. ya se canceló)', () => {
    usePlayerStore.getState().startSleepTimer(15);
    usePlayerStore.getState().cancelSleepTimer();
    usePlayerStore.getState().expireSleepTimer();

    expect(usePlayerStore.getState().status).toBe('playing');
  });

  it('detener la radio también quita el temporizador', () => {
    usePlayerStore.getState().startSleepTimer(30);
    usePlayerStore.getState().stop();

    expect(usePlayerStore.getState().sleepTimer).toBeNull();
  });
});
