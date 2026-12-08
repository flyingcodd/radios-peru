import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { zustandStorage } from '../../../../shared/storage';
import type { Station } from '../../../stations';

const MAX_RECENT = 10;

type RecentlyPlayedState = {
  /** La más reciente primero, sin repetidas. */
  stations: Station[];
  /** Pone la emisora al inicio del historial. */
  add: (station: Station) => void;
};

// Historial de "Continúa escuchando". Se guarda en MMKV.
export const useRecentlyPlayedStore = create<RecentlyPlayedState>()(
  persist(
    set => ({
      stations: [],
      add: station =>
        set(({ stations }) => ({
          stations: [
            station,
            ...stations.filter(item => item.id !== station.id),
          ].slice(0, MAX_RECENT),
        })),
    }),
    {
      name: 'recently-played',
      storage: createJSONStorage(() => zustandStorage),
      partialize: state => ({ stations: state.stations }),
      version: 1,
    },
  ),
);
