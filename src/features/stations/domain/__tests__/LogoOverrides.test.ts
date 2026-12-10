import { resolveLogoUrl } from '../LogoOverrides';

describe('resolveLogoUrl', () => {
  const station = { id: 'a', logoUrl: 'https://radio-browser.com/a.png' };

  it('prefiere el logo corregido', () => {
    expect(resolveLogoUrl(station, { a: 'https://fix.com/a.png' })).toBe(
      'https://fix.com/a.png',
    );
  });

  it('usa el del catálogo si no hay corrección para esa emisora', () => {
    expect(resolveLogoUrl(station, { b: 'https://fix.com/b.png' })).toBe(
      station.logoUrl,
    );
    expect(resolveLogoUrl(station, undefined)).toBe(station.logoUrl);
  });

  it('corrige emisoras que no traen logo', () => {
    expect(resolveLogoUrl({ id: 'a' }, { a: 'https://fix.com/a.png' })).toBe(
      'https://fix.com/a.png',
    );
  });
});
