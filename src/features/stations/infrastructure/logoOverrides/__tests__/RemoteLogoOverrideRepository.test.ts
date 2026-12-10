import { HttpError, type HttpClient } from '../../../../../shared/api';
import { RemoteLogoOverrideRepository } from '../RemoteLogoOverrideRepository';

function memoryCache() {
  const values = new Map<string, string>();
  return {
    getString: (key: string) => values.get(key),
    set: (key: string, value: string) => {
      values.set(key, value);
    },
  };
}

const httpReturning = (get: HttpClient['get']) => ({ get }) as HttpClient;

describe('RemoteLogoOverrideRepository', () => {
  it('descarga la lista y la deja guardada', async () => {
    const cache = memoryCache();
    const repo = new RemoteLogoOverrideRepository(
      httpReturning(<T>() =>
        Promise.resolve({
          logos: { a: { logo: 'https://x.com/a.png' } },
        } as T),
      ),
      cache,
    );

    expect(repo.getCached()).toBeUndefined();
    expect(await repo.fetch()).toEqual({
      ok: true,
      value: { a: 'https://x.com/a.png' },
    });
    expect(repo.getCached()?.overrides).toEqual({ a: 'https://x.com/a.png' });
  });

  it('si falla la red, devuelve error y conserva la copia anterior', async () => {
    const cache = memoryCache();
    cache.set(
      'logo-overrides',
      JSON.stringify({ overrides: { a: 'https://x.com/a.png' }, updatedAt: 1 }),
    );
    const repo = new RemoteLogoOverrideRepository(
      httpReturning(() => Promise.reject(new HttpError('network', 'sin red'))),
      cache,
    );

    expect(await repo.fetch()).toEqual({
      ok: false,
      error: { kind: 'network' },
    });
    expect(repo.getCached()?.overrides).toEqual({ a: 'https://x.com/a.png' });
  });

  it('ignora una copia guardada corrupta', () => {
    const cache = memoryCache();
    cache.set('logo-overrides', '{no es json');
    const repo = new RemoteLogoOverrideRepository(
      httpReturning(<T>() => Promise.resolve({} as T)),
      cache,
    );
    expect(repo.getCached()).toBeUndefined();
  });
});
