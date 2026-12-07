// API pública de la feature player.
export type { PlaybackStatus } from './domain/PlaybackStatus';

export { ReactNativeVideoEngine as AudioEngine } from './infrastructure/ReactNativeVideoEngine';

export { usePlayer } from './presentation/hooks/usePlayer';
export { usePlayerStore } from './presentation/store/playerStore';

export { MiniPlayer } from './presentation/components/MiniPlayer';
export { PlayPauseButton } from './presentation/components/PlayPauseButton';
