// API pública de la feature player.
export type { PlaybackStatus } from './domain/PlaybackStatus';
export type { SleepTimer, SleepTimerOption } from './domain/SleepTimer';
export { SLEEP_TIMER_OPTIONS } from './domain/SleepTimer';
export { describeStream } from './domain/describeStream';

export { ReactNativeVideoEngine as AudioEngine } from './infrastructure/ReactNativeVideoEngine';

export { usePlayer } from './presentation/hooks/usePlayer';
export { usePlayerStore } from './presentation/store/playerStore';
export { useRecentlyPlayedStore } from './presentation/store/recentlyPlayedStore';

export { MiniPlayer } from './presentation/components/MiniPlayer';
export { PlayPauseButton } from './presentation/components/PlayPauseButton';
export { VolumeControl } from './presentation/components/VolumeControl';
export {
  SLEEP_TIMER_LABELS,
  SleepTimerSheet,
} from './presentation/components/SleepTimerSheet';
