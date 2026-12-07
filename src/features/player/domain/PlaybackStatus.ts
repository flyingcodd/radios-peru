/**
 * Estado de la reproducción.
 * - idle: no hay emisora seleccionada.
 * - loading: conectando o recargando el buffer.
 * - playing / paused: lo que parece.
 * - error: el stream no se pudo reproducir (caído, formato no soportado...).
 */
export type PlaybackStatus =
  'idle' | 'loading' | 'playing' | 'paused' | 'error';
