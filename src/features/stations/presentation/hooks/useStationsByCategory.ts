import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { env } from '../../../../shared/config';
import { unwrap } from '../../../../shared/lib';
import { getStationsByCategory } from '../../application/GetStationsByCategory';
import type { Station } from '../../domain/Station';
import type { StationCategory } from '../../domain/StationCategory';
import type { StationError } from '../../domain/StationRepository';
import { useStationsDependencies } from '../StationsDependencies';
import { stationKeys } from './stationKeys';

/** Emisoras de una categoría. 'all' devuelve las más escuchadas. */
export function useStationsByCategory({
  category,
  countryCode = env.countryCode,
  limit = 20,
}: {
  category: StationCategory;
  countryCode?: string;
  limit?: number;
}) {
  const deps = useStationsDependencies();
  // deps es estable (viene del composition root), no forma parte de la clave.
  // eslint-disable-next-line @tanstack/query/exhaustive-deps
  return useQuery<Station[], StationError>({
    queryKey: stationKeys.byCategory(category, countryCode, limit),
    queryFn: async () =>
      unwrap(
        await getStationsByCategory({ category, countryCode, limit }, deps),
      ),
    // Al cambiar de categoría se mantiene la lista anterior mientras carga.
    placeholderData: keepPreviousData,
  });
}
