import type { StationCity } from '../domain/StationCity';
import type { StationRepository } from '../domain/StationRepository';

type Deps = { stationRepository: StationRepository };

export function getStationsByCity(
  args: { city: StationCity; countryCode: string; limit?: number },
  deps: Deps,
) {
  return deps.stationRepository.getByCity({
    city: args.city,
    countryCode: args.countryCode,
    limit: args.limit ?? 20,
  });
}
