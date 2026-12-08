// API pública de la feature favorites.
export type { Favorite, FavoritesOrder } from './domain/Favorite';
export { FAVORITES_ORDERS } from './domain/Favorite';

export { sortFavorites } from './application/sortFavorites';

export { useFavoritesStore } from './presentation/store/favoritesStore';
export {
  useFavoriteActions,
  useFavorites,
} from './presentation/hooks/useFavorites';

export { FavoritesEmptyState } from './presentation/components/FavoritesEmptyState';
export { FavoritesOrderFilter } from './presentation/components/FavoritesOrderFilter';
