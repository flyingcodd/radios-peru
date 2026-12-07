import { focusManager, QueryClient } from '@tanstack/react-query';
import { AppState, Platform } from 'react-native';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // El catálogo de emisoras cambia poco: 5 min sin volver a pedirlo.
      staleTime: 5 * 60 * 1000,
      retry: 2,
    },
  },
});

// En React Native no hay "foco de ventana": se usa el estado de la app para
// que las queries se refresquen al volver del segundo plano.
AppState.addEventListener('change', status => {
  if (Platform.OS !== 'web') {
    focusManager.setFocused(status === 'active');
  }
});
