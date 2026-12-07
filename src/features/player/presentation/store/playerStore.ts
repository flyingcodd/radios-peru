import { create } from 'zustand';
import type { Station } from '../../../stations';
import type { PlaybackStatus } from '../../domain/PlaybackStatus';

type PlayerState = {
  station: Station | null;
  status: PlaybackStatus;
  /**
   * Cambia cada vez que hay que (re)conectar al stream. Al reanudar una radio
   * se vuelve a conectar para escuchar en vivo, no desde donde se pausó.
   */
  session: number;

  /** Reproduce una emisora. Si es la misma y está en pausa, la reanuda. */
  play: (station: Station) => void;
  pause: () => void;
  resume: () => void;
  toggle: () => void;
  stop: () => void;

  /**
   * Eventos que reporta el motor de audio (infrastructure/). La UI no los
   * llama: solo existen para que el estado refleje lo que pasa de verdad.
   */
  engine: {
    buffering: (isBuffering: boolean) => void;
    playbackChanged: (isPlaying: boolean) => void;
    failed: () => void;
  };
};

// Solo estado de la sesión actual: no se persiste (al abrir la app no suena nada).
export const usePlayerStore = create<PlayerState>()((set, get) => ({
  station: null,
  status: 'idle',
  session: 0,

  play: station => {
    const current = get();
    if (current.station?.id === station.id && current.status !== 'error') {
      current.resume();
      return;
    }
    set({ station, status: 'loading', session: current.session + 1 });
  },
  pause: () => {
    if (get().station) {
      set({ status: 'paused' });
    }
  },
  resume: () => {
    const { station, status, session } = get();
    if (station && (status === 'paused' || status === 'error')) {
      set({ status: 'loading', session: session + 1 });
    }
  },
  toggle: () => {
    const { status } = get();
    if (status === 'playing' || status === 'loading') {
      get().pause();
    } else {
      get().resume();
    }
  },
  stop: () => set({ station: null, status: 'idle' }),

  engine: {
    buffering: isBuffering => {
      const { status } = get();
      if (status === 'paused' || status === 'idle') {
        return;
      }
      set({ status: isBuffering ? 'loading' : 'playing' });
    },
    playbackChanged: isPlaying => {
      const { status } = get();
      if (isPlaying && status !== 'paused') {
        set({ status: 'playing' });
      } else if (!isPlaying && status === 'playing') {
        // Pausa desde la notificación o la pantalla de bloqueo.
        set({ status: 'paused' });
      }
    },
    failed: () => set({ status: 'error' }),
  },
}));
