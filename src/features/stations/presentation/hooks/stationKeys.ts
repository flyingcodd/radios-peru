import type { StationCategory } from '../../domain/StationCategory';
import type { StationCity } from '../../domain/StationCity';

// Claves de TanStack Query de la feature, en un solo lugar para poder
// invalidar por prefijo (por ejemplo, todo lo de 'stations').
export const stationKeys = {
  all: ['stations'] as const,
  top: (countryCode: string, limit: number) =>
    [...stationKeys.all, 'top', { countryCode, limit }] as const,
  byCategory: (category: StationCategory, countryCode: string, limit: number) =>
    [...stationKeys.all, 'category', { category, countryCode, limit }] as const,
  byCity: (city: StationCity, countryCode: string, limit: number) =>
    [...stationKeys.all, 'city', { city, countryCode, limit }] as const,
  search: (query: string, countryCode: string) =>
    [...stationKeys.all, 'search', { query, countryCode }] as const,
  logoOverrides: () => [...stationKeys.all, 'logoOverrides'] as const,
};
