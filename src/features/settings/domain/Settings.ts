export type AudioQuality = 'auto' | 'high' | 'medium' | 'low';

export const AUDIO_QUALITIES: readonly AudioQuality[] = [
  'auto',
  'high',
  'medium',
  'low',
];

/** Preferencias del usuario. Se guardan en el teléfono. */
export type Settings = {
  audioQuality: AudioQuality;
  /** Seguir sonando con la pantalla apagada o en otra app. */
  backgroundPlayback: boolean;
  /** No reproducir con datos móviles. */
  wifiOnly: boolean;
};

export const DEFAULT_SETTINGS: Settings = {
  audioQuality: 'high',
  backgroundPlayback: true,
  wifiOnly: false,
};
