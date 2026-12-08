import { useShallow } from 'zustand/react/shallow';
import { usePlayerStore } from '../store/playerStore';

/** Estado y acciones del reproductor para la UI. */
export function usePlayer() {
  return usePlayerStore(
    useShallow(state => ({
      station: state.station,
      status: state.status,
      errorMessage: state.errorMessage,
      isPlaying: state.status === 'playing' || state.status === 'loading',
      /** Hay más de una emisora en la cola: anterior/siguiente sirven. */
      canSkip: state.queue.length > 1,
      volume: state.volume,
      sleepTimer: state.sleepTimer,
      play: state.play,
      pause: state.pause,
      resume: state.resume,
      toggle: state.toggle,
      stop: state.stop,
      next: state.next,
      previous: state.previous,
      setVolume: state.setVolume,
    })),
  );
}
