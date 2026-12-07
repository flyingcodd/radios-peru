import { HttpError, type HttpClient } from '../../../../shared/api';
import { err, ok, type Result } from '../../../../shared/lib';
import type { Station } from '../../domain/Station';
import type { StationCategory } from '../../domain/StationCategory';
import type {
  StationError,
  StationRepository,
} from '../../domain/StationRepository';
import { mapStation } from './mapStation';
import type { RadioBrowserStationDto } from './RadioBrowserStationDto';

// Las emisoras peruanas usan tags en español y en inglés, así que cada
// categoría busca por varios tags y se combinan los resultados.
const CATEGORY_TAGS: Record<Exclude<StationCategory, 'all'>, string[]> = {
  news: ['news', 'noticias'],
  music: ['music', 'musica', 'música'],
  sports: ['sports', 'deportes'],
};

/** ADAPTADOR: implementa StationRepository con la API de Radio Browser. */
export class RadioBrowserStationRepository implements StationRepository {
  constructor(private readonly http: HttpClient) {}

  async getTop(params: {
    countryCode: string;
    limit: number;
  }): Promise<Result<Station[], StationError>> {
    try {
      const dtos = await this.search({
        countrycode: params.countryCode,
        limit: params.limit,
      });
      return ok(dtos.map(mapStation));
    } catch (error) {
      return err(toStationError(error));
    }
  }

  async getByCategory(params: {
    category: Exclude<StationCategory, 'all'>;
    countryCode: string;
    limit: number;
  }): Promise<Result<Station[], StationError>> {
    try {
      const lists = await Promise.all(
        CATEGORY_TAGS[params.category].map(tag =>
          this.search({
            countrycode: params.countryCode,
            tag,
            limit: params.limit,
          }),
        ),
      );
      const unique = new Map<string, RadioBrowserStationDto>();
      for (const dto of lists.flat()) {
        unique.set(dto.stationuuid, dto);
      }
      const stations = [...unique.values()]
        .sort((a, b) => b.clickcount - a.clickcount)
        .slice(0, params.limit)
        .map(mapStation);
      return ok(stations);
    } catch (error) {
      return err(toStationError(error));
    }
  }

  private search(params: { countrycode: string; limit: number; tag?: string }) {
    return this.http.get<RadioBrowserStationDto[]>('/json/stations/search', {
      params: {
        ...params,
        order: 'clickcount',
        reverse: true,
        hidebroken: true,
      },
    });
  }
}

function toStationError(error: unknown): StationError {
  if (error instanceof HttpError && error.kind === 'http') {
    return { kind: 'unavailable' };
  }
  return { kind: 'network' };
}
