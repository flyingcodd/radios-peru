import { useQuery } from '@tanstack/react-query';
import { unwrap } from '../../../../shared/lib';
import { resolveLogoUrl, type LogoOverrides } from '../../domain/LogoOverrides';
import type { Station } from '../../domain/Station';
import type { StationError } from '../../domain/StationRepository';
import { useStationsDependencies } from '../StationsDependencies';
import { stationKeys } from './stationKeys';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Lista de logos corregidos. Arranca con la copia guardada en el teléfono
 * (sin esperar a la red) y se vuelve a pedir como mucho una vez al día. Si
 * la descarga falla, se sigue usando la copia guardada.
 */
export function useLogoOverrides() {
  // repo es estable (viene del composition root), no forma parte de la clave.
  const { logoOverrideRepository: repo } = useStationsDependencies();
  return useQuery<LogoOverrides, StationError>({
    queryKey: stationKeys.logoOverrides(),
    queryFn: async ({ signal }) => unwrap(await repo.fetch(signal)),
    initialData: () => repo.getCached()?.overrides,
    initialDataUpdatedAt: () => repo.getCached()?.updatedAt,
    staleTime: ONE_DAY_MS,
    gcTime: Infinity,
    retry: 1,
  });
}

/** El logo a mostrar para la emisora: el corregido o el de Radio Browser. */
export function useStationLogoUrl(
  station: Pick<Station, 'id' | 'logoUrl'> | null | undefined,
): string | undefined {
  const { data } = useLogoOverrides();
  return station ? resolveLogoUrl(station, data) : undefined;
}
