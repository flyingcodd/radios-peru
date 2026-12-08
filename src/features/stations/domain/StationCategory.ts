// Categorías propias del dominio. El adaptador las traduce a tags de Radio Browser.
export type StationCategory = 'all' | 'news' | 'music' | 'sports' | 'culture';

export const STATION_CATEGORIES: readonly StationCategory[] = [
  'all',
  'news',
  'music',
  'sports',
  'culture',
];

/** Un género concreto: toda categoría menos "Todas". */
export type StationGenre = Exclude<StationCategory, 'all'>;
