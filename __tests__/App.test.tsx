/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { queryClient } from '../src/app/providers';

// Repositorio falso: el test no debe hacer peticiones reales a Radio Browser.
jest.mock('../src/app/providers/dependencies', () => ({
  dependencies: {
    stationRepository: {
      getTop: () => Promise.resolve({ ok: true, value: [] }),
      getByCategory: () => Promise.resolve({ ok: true, value: [] }),
    },
    logoOverrideRepository: {
      getCached: () => undefined,
      fetch: () => Promise.resolve({ ok: true, value: {} }),
    },
  },
}));

test('renders correctly', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  // Desmontar dentro de act para que la navegación no actualice estado tras el test.
  await ReactTestRenderer.act(() => {
    renderer?.unmount();
  });
});

// Limpia la caché de TanStack Query: sus timers dejan a Jest esperando al terminar.
afterAll(() => {
  queryClient.clear();
});
