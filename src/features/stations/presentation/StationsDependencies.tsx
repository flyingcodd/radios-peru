import { createContext, useContext, type ReactNode } from 'react';
import type { LogoOverrideRepository } from '../domain/LogoOverrides';
import type { StationRepository } from '../domain/StationRepository';

type Dependencies = {
  stationRepository: StationRepository;
  logoOverrideRepository: LogoOverrideRepository;
};

const StationsDependenciesContext = createContext<Dependencies | null>(null);

/**
 * Inyecta las implementaciones que usa la feature. Lo monta AppProviders;
 * en tests se puede pasar un repositorio falso.
 */
export function StationsDependenciesProvider({
  children,
  ...dependencies
}: Dependencies & { children: ReactNode }) {
  return (
    <StationsDependenciesContext.Provider value={dependencies}>
      {children}
    </StationsDependenciesContext.Provider>
  );
}

export function useStationsDependencies(): Dependencies {
  const dependencies = useContext(StationsDependenciesContext);
  if (!dependencies) {
    throw new Error(
      'useStationsDependencies debe usarse dentro de <StationsDependenciesProvider>',
    );
  }
  return dependencies;
}
