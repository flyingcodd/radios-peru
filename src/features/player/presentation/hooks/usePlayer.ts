import { useShallow } from 'zustand/react/shallow';
import { usePlayerStore } from '../store/playerStore';

/** Estado y acciones del reproductor para la UI. */
export function usePlayer() {
  return usePlayerStore(
    useShallow(state => ({
      station: state.station,
      status: state.status,
      isPlaying: state.status === 'playing' || state.status === 'loading',
      play: state.play,
      pause: state.pause,
      resume: state.resume,
      toggle: state.toggle,
      stop: state.stop,
    })),
  );
}
