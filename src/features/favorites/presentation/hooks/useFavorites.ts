import { useMemo } from 'react';
import { sortFavorites } from '../../application/sortFavorites';
import type { FavoritesOrder } from '../../domain/Favorite';
import { useFavoritesStore } from '../store/favoritesStore';

/** Lista de favoritos ya ordenada. */
export function useFavorites(order: FavoritesOrder = 'saved') {
  const byId = useFavoritesStore(state => state.byId);
  const favorites = useMemo(
    () => sortFavorites(Object.values(byId), order),
    [byId, order],
  );
  return {
    favorites,
    stations: useMemo(() => favorites.map(f => f.station), [favorites]),
    count: favorites.length,
  };
}

/** Acciones y consulta rápida para pintar corazones en cualquier lista. */
export function useFavoriteActions() {
  const byId = useFavoritesStore(state => state.byId);
  const toggle = useFavoritesStore(state => state.toggle);
  return {
    isFavorite: (stationId: string) => stationId in byId,
    toggle,
  };
}
