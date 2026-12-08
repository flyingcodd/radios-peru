import { useEffect } from 'react';
import { useFavoritesStore } from '../../features/favorites';
import { usePlayerStore } from '../../features/player';

/**
 * Conecta player con favorites sin que se conozcan entre sí: cada vez que
 * empieza a sonar una emisora, se marca como escuchada en favoritos
 * (para el orden "Recientes"). No pinta nada.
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
          useFavoritesStore.getState().markPlayed(state.station);
        }
      }),
    [],
  );
  return null;
}
