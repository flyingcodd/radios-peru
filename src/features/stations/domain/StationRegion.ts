import type { Station } from './Station';

/** Filtro por zona: Lima o el resto del país ("Provincias"). */
export type StationRegion = 'all' | 'lima' | 'provinces';

export const STATION_REGIONS: readonly StationRegion[] = [
  'all',
  'lima',
  'provinces',
];

/** Radio Browser guarda la región en `city`: "Lima" es Lima. */
export function filterByRegion(
  stations: Station[],
  region: StationRegion,
): Station[] {
  if (region === 'all') {
    return stations;
  }
  const isLima = (station: Station) =>
    station.city?.trim().toLowerCase() === 'lima';
  return stations.filter(station =>
    region === 'lima' ? isLima(station) : !isLima(station),
  );
}
