import type { Station } from '../../stations';

/**
 * Emisora guardada. Se guarda la emisora completa (no solo el id) para
 * poder mostrar la lista sin red.
 */
export type Favorite = {
  station: Station;
  /** Cuándo se guardó (ms). */
  savedAt: number;
  /** Última vez que se reprodujo (ms). Sin valor si nunca se escuchó. */
  lastPlayedAt?: number;
};

/** Orden de la lista. 'saved': las últimas guardadas primero. */
export type FavoritesOrder = 'saved' | 'recent' | 'alphabetical';

export const FAVORITES_ORDERS: readonly FavoritesOrder[] = [
  'saved',
  'recent',
  'alphabetical',
];
