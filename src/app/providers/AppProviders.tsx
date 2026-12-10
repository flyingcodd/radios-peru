import { QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StationsDependenciesProvider } from '../../features/stations';
import { dependencies } from './dependencies';
import { queryClient } from './queryClient';
import { RecentlyPlayedSync } from './RecentlyPlayedSync';
import { WifiOnlyGuard } from './WifiOnlyGuard';

/** Todos los providers globales de la app, en un solo lugar. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <StationsDependenciesProvider
          stationRepository={dependencies.stationRepository}
          logoOverrideRepository={dependencies.logoOverrideRepository}
        >
          <RecentlyPlayedSync />
          <WifiOnlyGuard />
          {children}
        </StationsDependenciesProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
