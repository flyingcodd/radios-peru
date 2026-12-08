import type { Station } from '../Station';
import { filterByRegion } from '../StationRegion';

const station = (id: string, city?: string): Station => ({
  id,
  name: id,
  streamUrl: 'https://example.com',
  countryCode: 'PE',
  tags: [],
  city,
});

const stations = [
  station('a', 'Lima'),
  station('b', 'Cusco'),
  station('c'),
  station('d', ' lima '),
];

describe('filterByRegion', () => {
  it('"all" devuelve todas', () => {
    expect(filterByRegion(stations, 'all')).toHaveLength(4);
  });

  it('"lima" solo las de Lima, sin importar mayúsculas ni espacios', () => {
    expect(filterByRegion(stations, 'lima').map(s => s.id)).toEqual(['a', 'd']);
  });

  it('"provinces" el resto, incluidas las que no tienen región', () => {
    expect(filterByRegion(stations, 'provinces').map(s => s.id)).toEqual([
      'b',
      'c',
    ]);
  });
});
