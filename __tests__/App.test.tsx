/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('renders correctly', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });
  // Desmontar dentro de act para que la navegación no actualice estado tras el test.
  await ReactTestRenderer.act(async () => {
    renderer?.unmount();
  });
});
