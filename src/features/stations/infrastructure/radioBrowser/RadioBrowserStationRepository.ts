import { HttpError, type HttpClient } from '../../../../shared/api';
import { err, ok, type Result } from '../../../../shared/lib';
import type { Station } from '../../domain/Station';
import type { StationCategory } from '../../domain/StationCategory';
import type { StationCity } from '../../domain/StationCity';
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
  culture: ['culture', 'cultura', 'cultural'],
};

// Radio Browser guarda la región ("state"), no la ciudad. Trujillo está en
// La Libertad, y Cusco aparece escrito de las dos formas.
const CITY_STATES: Record<StationCity, string[]> = {
  lima: ['Lima'],
  arequipa: ['Arequipa'],
  cusco: ['Cusco', 'Cuzco'],
  trujillo: ['La Libertad', 'Trujillo'],
  piura: ['Piura'],
};

type SearchParams = {
  countrycode: string;
  limit: number;
  tag?: string;
  state?: string;
  name?: string;
};

/** ADAPTADOR: implementa StationRepository con la API de Radio Browser. */
export class RadioBrowserStationRepository implements StationRepository {
  constructor(private readonly http: HttpClient) {}

  getTop(params: { countryCode: string; limit: number }) {
    return this.run([{ countrycode: params.countryCode, limit: params.limit }]);
  }

  getByCategory(params: {
    category: Exclude<StationCategory, 'all'>;
    countryCode: string;
    limit: number;
  }) {
    return this.run(
      CATEGORY_TAGS[params.category].map(tag => ({
        countrycode: params.countryCode,
        tag,
        limit: params.limit,
      })),
      params.limit,
    );
  }

  getByCity(params: { city: StationCity; countryCode: string; limit: number }) {
    return this.run(
      CITY_STATES[params.city].map(state => ({
        countrycode: params.countryCode,
        state,
        limit: params.limit,
      })),
      params.limit,
    );
  }

  search(params: { query: string; countryCode: string; limit: number }) {
    return this.run([
      {
        countrycode: params.countryCode,
        name: params.query,
        limit: params.limit,
      },
    ]);
  }

  /**
   * Hace una o varias búsquedas en paralelo, quita duplicados y ordena por
   * popularidad.
   */
  private async run(
    searches: SearchParams[],
    limit?: number,
  ): Promise<Result<Station[], StationError>> {
    try {
      const lists = await Promise.all(searches.map(p => this.request(p)));
      const unique = new Map<string, RadioBrowserStationDto>();
      for (const dto of lists.flat()) {
        unique.set(dto.stationuuid, dto);
      }
      const dtos = [...unique.values()].sort(
        (a, b) => b.clickcount - a.clickcount,
      );
      return ok((limit ? dtos.slice(0, limit) : dtos).map(mapStation));
    } catch (error) {
      return err(toStationError(error));
    }
  }

  private request(params: SearchParams) {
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
