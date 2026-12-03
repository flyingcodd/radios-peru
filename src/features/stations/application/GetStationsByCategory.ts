import type { StationCategory } from '../domain/StationCategory';
import type { StationRepository } from '../domain/StationRepository';

type Deps = { stationRepository: StationRepository };

// "Todas" equivale a las más populares del país.
export function getStationsByCategory(
  args: { category: StationCategory; countryCode: string; limit?: number },
  deps: Deps,
) {
  const limit = args.limit ?? 20;
  if (args.category === 'all') {
    return deps.stationRepository.getTop({
      countryCode: args.countryCode,
      limit,
    });
  }
  return deps.stationRepository.getByCategory({
    category: args.category,
    countryCode: args.countryCode,
    limit,
  });
}
