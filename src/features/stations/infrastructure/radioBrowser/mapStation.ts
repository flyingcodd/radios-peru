import type { Station } from '../../domain/Station';
import type { RadioBrowserStationDto } from './RadioBrowserStationDto';

export function mapStation(dto: RadioBrowserStationDto): Station {
  return {
    id: dto.stationuuid,
    name: dto.name.trim(),
    streamUrl: dto.url_resolved || dto.url,
    logoUrl: dto.favicon || undefined,
    // Radio Browser no tiene ciudad; "state" es la región (Lima, Arequipa...).
    city: dto.state || undefined,
    countryCode: dto.countrycode,
    tags: dto.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(Boolean),
    // Radio Browser usa 0 y "UNKNOWN" cuando no lo sabe.
    bitrate: dto.bitrate > 0 ? dto.bitrate : undefined,
    codec: dto.codec && dto.codec !== 'UNKNOWN' ? dto.codec : undefined,
  };
}
