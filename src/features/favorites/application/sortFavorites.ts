import type { Favorite, FavoritesOrder } from '../domain/Favorite';

const byName = (a: Favorite, b: Favorite) =>
  a.station.name.localeCompare(b.station.name, 'es', { sensitivity: 'base' });

const bySavedAt = (a: Favorite, b: Favorite) => b.savedAt - a.savedAt;

// Las escuchadas más recientemente primero; las nunca escuchadas al final.
const byLastPlayed = (a: Favorite, b: Favorite) =>
  (b.lastPlayedAt ?? 0) - (a.lastPlayedAt ?? 0) || bySavedAt(a, b);

const COMPARATORS: Record<
  FavoritesOrder,
  (a: Favorite, b: Favorite) => number
> = {
  saved: bySavedAt,
  recent: byLastPlayed,
  alphabetical: byName,
};

export function sortFavorites(
  favorites: Favorite[],
  order: FavoritesOrder,
): Favorite[] {
  return [...favorites].sort(COMPARATORS[order]);
}
