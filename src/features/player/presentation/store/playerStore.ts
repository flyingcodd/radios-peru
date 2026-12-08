import { create } from 'zustand';
import type { Station } from '../../../stations';
import type { PlaybackStatus } from '../../domain/PlaybackStatus';
import {
  sleepTimerEndsAt,
  type SleepTimer,
  type SleepTimerOption,
} from '../../domain/SleepTimer';

type PlayerState = {
  station: Station | null;
  status: PlaybackStatus;
  /**
   * Cambia cada vez que hay que (re)conectar al stream. Al reanudar una radio
   * se vuelve a conectar para escuchar en vivo, no desde donde se pausó.
   */
  session: number;
  /** Por qué no se puede reproducir (lo muestra la UI). Solo con status 'error'. */
  errorMessage: string | null;
  /** Temporizador activo, o null. */
  sleepTimer: SleepTimer | null;
  /**
   * Lista desde la que se eligió la emisora (p. ej. el carrusel de
   * populares). Anterior/siguiente se mueven dentro de ella.
   */
  queue: Station[];
  /** Volumen de la app, de 0 a 1. */
  volume: number;

  /**
   * Reproduce una emisora. Si es la misma y está en pausa, la reanuda.
   * Con `queue`, anterior/siguiente recorren esa lista.
   */
  play: (station: Station, queue?: Station[]) => void;
  /** Siguiente/anterior de la cola; al llegar al final vuelve al inicio. */
  next: () => void;
  previous: () => void;
  setVolume: (volume: number) => void;
  pause: () => void;
  resume: () => void;
  toggle: () => void;
  stop: () => void;
  /**
   * Impide reproducir por una regla externa (p. ej. "Solo con Wi-Fi").
   * Deja el estado en 'error' con el mensaje; reanudar vuelve a intentarlo.
   */
  block: (message: string) => void;
  /** Pausa la radio cuando pase el tiempo elegido. Reemplaza al anterior. */
  startSleepTimer: (option: SleepTimerOption) => void;
  cancelSleepTimer: () => void;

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

// El setTimeout vive fuera del estado: no es un dato para la UI.
let sleepTimeout: ReturnType<typeof setTimeout> | null = null;
const clearSleepTimeout = () => {
  if (sleepTimeout) {
    clearTimeout(sleepTimeout);
    sleepTimeout = null;
  }
};

/** La cola tiene que incluir la emisora; si no, la emisora queda sola. */
function resolveQueue(station: Station, queue: Station[]): Station[] {
  return queue.some(item => item.id === station.id) ? queue : [station];
}

// Solo estado de la sesión actual: no se persiste (al abrir la app no suena nada).
export const usePlayerStore = create<PlayerState>()((set, get) => ({
  station: null,
  status: 'idle',
  session: 0,
  sleepTimer: null,
  errorMessage: null,
  queue: [],
  volume: 1,

  play: (station, queue) => {
    const current = get();
    const nextQueue = resolveQueue(station, queue ?? current.queue);
    if (current.station?.id === station.id && current.status !== 'error') {
      set({ queue: nextQueue });
      current.resume();
      return;
    }
    set({
      station,
      queue: nextQueue,
      status: 'loading',
      session: current.session + 1,
      errorMessage: null,
    });
  },
  next: () => skip(1),
  previous: () => skip(-1),
  setVolume: volume => set({ volume: Math.min(1, Math.max(0, volume)) }),
  pause: () => {
    if (get().station) {
      set({ status: 'paused' });
    }
  },
  resume: () => {
    const { station, status, session } = get();
    if (station && (status === 'paused' || status === 'error')) {
      set({ status: 'loading', session: session + 1, errorMessage: null });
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
  stop: () => set({ station: null, status: 'idle', errorMessage: null }),
  block: message => {
    if (get().station) {
      set({ status: 'error', errorMessage: message });
    }
  },

  startSleepTimer: option => {
    clearSleepTimeout();
    const endsAt = sleepTimerEndsAt(option);
    sleepTimeout = setTimeout(() => {
      sleepTimeout = null;
      set({ sleepTimer: null });
      get().pause();
    }, endsAt - Date.now());
    set({ sleepTimer: { option, endsAt } });
  },
  cancelSleepTimer: () => {
    clearSleepTimeout();
    set({ sleepTimer: null });
  },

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
    failed: () => set({ status: 'error', errorMessage: null }),
  },
}));

function skip(step: 1 | -1) {
  const { station, queue, play } = usePlayerStore.getState();
  if (!station || queue.length < 2) {
    return;
  }
  const index = queue.findIndex(item => item.id === station.id);
  play(queue[(index + step + queue.length) % queue.length]);
}
