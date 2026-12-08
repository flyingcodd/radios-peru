import { ok } from '../../../shared/lib';
import type { StationRepository } from '../domain/StationRepository';

type Deps = { stationRepository: StationRepository };

/** Con menos de este número de letras no se busca. */
export const MIN_SEARCH_LENGTH = 2;

export async function searchStations(
  args: { query: string; countryCode: string; limit?: number },
  deps: Deps,
) {
  const query = args.query.trim();
  if (query.length < MIN_SEARCH_LENGTH) {
    return ok([]);
  }
  return deps.stationRepository.search({
    query,
    countryCode: args.countryCode,
    limit: args.limit ?? 30,
  });
}
