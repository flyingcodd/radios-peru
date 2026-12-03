import type { StationRepository } from '../domain/StationRepository';

type Deps = { stationRepository: StationRepository };

export function getTopStations(
  args: { countryCode: string; limit?: number },
  deps: Deps,
) {
  return deps.stationRepository.getTop({
    countryCode: args.countryCode,
    limit: args.limit ?? 20,
  });
}
