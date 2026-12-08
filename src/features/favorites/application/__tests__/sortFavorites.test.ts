import type { Station } from '../../../stations';
import type { Favorite } from '../../domain/Favorite';
import { sortFavorites } from '../sortFavorites';

const station = (id: string, name: string): Station => ({
  id,
  name,
  streamUrl: `https://example.com/${id}`,
  countryCode: 'PE',
  tags: [],
});

const favorites: Favorite[] = [
  { station: station('a', 'Radio Moda'), savedAt: 1, lastPlayedAt: 50 },
  { station: station('b', 'Ritmo Romántica'), savedAt: 3 },
  { station: station('c', 'exitosa'), savedAt: 2, lastPlayedAt: 90 },
];

const ids = (list: Favorite[]) => list.map(f => f.station.id);

describe('sortFavorites', () => {
  it('Todas: las últimas guardadas primero', () => {
    expect(ids(sortFavorites(favorites, 'saved'))).toEqual(['b', 'c', 'a']);
  });

  it('Recientes: las últimas escuchadas primero y las nunca escuchadas al final', () => {
    expect(ids(sortFavorites(favorites, 'recent'))).toEqual(['c', 'a', 'b']);
  });

  it('A–Z: ignora mayúsculas y tildes', () => {
    expect(ids(sortFavorites(favorites, 'alphabetical'))).toEqual([
      'c',
      'a',
      'b',
    ]);
  });

  it('no modifica la lista original', () => {
    const copy = [...favorites];
    sortFavorites(favorites, 'alphabetical');
    expect(favorites).toEqual(copy);
  });
});
