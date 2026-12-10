import { parseLogoOverrides } from '../parseLogoOverrides';

describe('parseLogoOverrides', () => {
  it('usa las URLs absolutas tal cual', () => {
    expect(
      parseLogoOverrides({
        version: 2,
        baseUrl: 'https://cdn.example.com/logos/',
        logos: {
          a: { name: 'Radio A', logo: 'https://otro.com/a.png' },
        },
      }),
    ).toEqual({ a: 'https://otro.com/a.png' });
  });

  it('arma las rutas relativas con baseUrl, con o sin barras de más', () => {
    expect(
      parseLogoOverrides({
        baseUrl: 'https://cdn.example.com/logos/',
        logos: { a: { logo: 'a.png' }, b: { logo: '/b.png' } },
      }),
    ).toEqual({
      a: 'https://cdn.example.com/logos/a.png',
      b: 'https://cdn.example.com/logos/b.png',
    });
  });

  it('acepta el formato corto { id: url }', () => {
    expect(parseLogoOverrides({ logos: { a: 'https://x.com/a.png' } })).toEqual(
      { a: 'https://x.com/a.png' },
    );
  });

  it('ignora las entradas inválidas sin descartar el resto', () => {
    expect(
      parseLogoOverrides({
        logos: {
          ok: { logo: 'https://x.com/ok.png' },
          vacio: { logo: '  ' },
          sinLogo: { name: 'Sin logo' },
          numero: { logo: 42 },
          relativoSinBase: { logo: 'a.png' },
        },
      }),
    ).toEqual({ ok: 'https://x.com/ok.png' });
  });

  it('lanza si el archivo no tiene "logos"', () => {
    expect(() => parseLogoOverrides({ version: 2 })).toThrow();
    expect(() => parseLogoOverrides(null)).toThrow();
    expect(() => parseLogoOverrides([])).toThrow();
  });
});
