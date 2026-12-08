import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { env } from '../../../../shared/config';
import { unwrap } from '../../../../shared/lib';
import { getStationsByCity } from '../../application/GetStationsByCity';
import type { Station } from '../../domain/Station';
import type { StationCity } from '../../domain/StationCity';
import type { StationError } from '../../domain/StationRepository';
import { useStationsDependencies } from '../StationsDependencies';
import { stationKeys } from './stationKeys';

/** Emisoras de una ciudad, las más escuchadas primero. */
export function useStationsByCity({
  city,
  countryCode = env.countryCode,
  limit = 20,
}: {
  city: StationCity;
  countryCode?: string;
  limit?: number;
}) {
  const deps = useStationsDependencies();
  // deps es estable (viene del composition root), no forma parte de la clave.
  // eslint-disable-next-line @tanstack/query/exhaustive-deps
  return useQuery<Station[], StationError>({
    queryKey: stationKeys.byCity(city, countryCode, limit),
    queryFn: async () =>
      unwrap(await getStationsByCity({ city, countryCode, limit }, deps)),
    // Al cambiar de ciudad se mantiene la lista anterior mientras carga.
    placeholderData: keepPreviousData,
  });
}
