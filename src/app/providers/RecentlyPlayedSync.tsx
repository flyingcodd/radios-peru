import { useEffect } from 'react';
import { useFavoritesStore } from '../../features/favorites';
import { usePlayerStore, useRecentlyPlayedStore } from '../../features/player';

/**
 * Cada vez que empieza a sonar una emisora la guarda en el historial
 * ("Continúa escuchando") y la marca como escuchada en favoritos (orden
 * "Recientes"), sin que player y favorites se conozcan. No pinta nada.
 */
export function RecentlyPlayedSync() {
  useEffect(
    () =>
      usePlayerStore.subscribe((state, prev) => {
        if (
          state.station &&
          state.status === 'playing' &&
          (prev.status !== 'playing' || prev.station?.id !== state.station.id)
        ) {
          useRecentlyPlayedStore.getState().add(state.station);
          useFavoritesStore.getState().markPlayed(state.station);
        }
      }),
    [],
  );
  return null;
}
