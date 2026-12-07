import { useQuery } from '@tanstack/react-query';
import { env } from '../../../../shared/config';
import { unwrap } from '../../../../shared/lib';
import { getTopStations } from '../../application/GetTopStations';
import type { Station } from '../../domain/Station';
import type { StationError } from '../../domain/StationRepository';
import { useStationsDependencies } from '../StationsDependencies';
import { stationKeys } from './stationKeys';

/** Emisoras más escuchadas del país. */
export function useTopStations({
  countryCode = env.countryCode,
  limit = 20,
}: { countryCode?: string; limit?: number } = {}) {
  const deps = useStationsDependencies();
  // deps es estable (viene del composition root), no forma parte de la clave.
  // eslint-disable-next-line @tanstack/query/exhaustive-deps
  return useQuery<Station[], StationError>({
    queryKey: stationKeys.top(countryCode, limit),
    queryFn: async () =>
      unwrap(await getTopStations({ countryCode, limit }, deps)),
  });
}
