import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { zustandStorage } from '../../../../shared/storage';
import type { Station } from '../../../stations';
import type { Favorite } from '../../domain/Favorite';

type FavoritesState = {
  /** Por id de emisora, para saber en O(1) si una es favorita. */
  byId: Record<string, Favorite>;

  /** Guarda la emisora o la quita si ya estaba. */
  toggle: (station: Station) => void;
  remove: (stationId: string) => void;
  /**
   * Registra que se escuchó (para el orden "Recientes") y actualiza los
   * datos guardados de la emisora. No hace nada si no es favorita.
   */
  markPlayed: (station: Station) => void;
};

// Se persiste en MMKV: los favoritos sobreviven al cerrar la app.
export const useFavoritesStore = create<FavoritesState>()(
  persist(
    set => ({
      byId: {},

      toggle: station =>
        set(({ byId }) => {
          if (byId[station.id]) {
            const { [station.id]: _removed, ...rest } = byId;
            return { byId: rest };
          }
          return {
            byId: { ...byId, [station.id]: { station, savedAt: Date.now() } },
          };
        }),

      remove: stationId =>
        set(({ byId }) => {
          const { [stationId]: _removed, ...rest } = byId;
          return { byId: rest };
        }),

      markPlayed: station =>
        set(({ byId }) => {
          const current = byId[station.id];
          if (!current) {
            return {};
          }
          return {
            byId: {
              ...byId,
              [station.id]: { ...current, station, lastPlayedAt: Date.now() },
            },
          };
        }),
    }),
    {
      name: 'favorites',
      storage: createJSONStorage(() => zustandStorage),
      // Solo los datos; las acciones no se guardan.
      partialize: state => ({ byId: state.byId }),
      // Súbelo si cambia la forma de Favorite y agrega `migrate`.
      version: 1,
    },
  ),
);
