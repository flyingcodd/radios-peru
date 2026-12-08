import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { env } from '../../../../shared/config';
import { unwrap, useDebouncedValue } from '../../../../shared/lib';
import {
  MIN_SEARCH_LENGTH,
  searchStations,
} from '../../application/SearchStations';
import type { Station } from '../../domain/Station';
import type { StationError } from '../../domain/StationRepository';
import { useStationsDependencies } from '../StationsDependencies';
import { stationKeys } from './stationKeys';

/**
 * Busca emisoras por nombre mientras el usuario escribe. Espera a que deje
 * de teclear para no lanzar una petición por cada letra.
 */
export function useStationSearch({
  query,
  countryCode = env.countryCode,
}: {
  query: string;
  countryCode?: string;
}) {
  const deps = useStationsDependencies();
  const debounced = useDebouncedValue(query.trim(), 350);
  const isActive = query.trim().length >= MIN_SEARCH_LENGTH;

  // deps es estable (viene del composition root), no forma parte de la clave.
  // eslint-disable-next-line @tanstack/query/exhaustive-deps
  const result = useQuery<Station[], StationError>({
    queryKey: stationKeys.search(debounced.toLowerCase(), countryCode),
    queryFn: async () =>
      unwrap(await searchStations({ query: debounced, countryCode }, deps)),
    enabled: debounced.length >= MIN_SEARCH_LENGTH,
    placeholderData: keepPreviousData,
  });

  return {
    /** Resultado de useQuery (data, error, refetch...). */
    result,
    /** Hay texto suficiente para mostrar resultados en vez del contenido normal. */
    isActive,
    /** El texto cambió y todavía no llegan sus resultados. */
    isSearching: isActive && (debounced !== query.trim() || result.isFetching),
  };
}
