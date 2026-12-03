import type { Result } from '../../../shared/lib';
import type { Station } from './Station';
import type { StationCategory } from './StationCategory';

export type StationError = { kind: 'network' } | { kind: 'unavailable' };

// PUERTO: lo implementa un adaptador en infrastructure/.
export interface StationRepository {
  getTop(params: {
    countryCode: string;
    limit: number;
  }): Promise<Result<Station[], StationError>>;

  getByCategory(params: {
    category: Exclude<StationCategory, 'all'>;
    countryCode: string;
    limit: number;
  }): Promise<Result<Station[], StationError>>;
}
