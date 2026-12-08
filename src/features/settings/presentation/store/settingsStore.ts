import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { zustandStorage } from '../../../../shared/storage';
import { DEFAULT_SETTINGS, type Settings } from '../../domain/Settings';

type SettingsState = Settings & {
  set: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
};

// Persistido en MMKV, igual que favoritos.
export const useSettingsStore = create<SettingsState>()(
  persist(
    set => ({
      ...DEFAULT_SETTINGS,
      set: (key, value) => set({ [key]: value } as Partial<Settings>),
    }),
    {
      name: 'settings',
      storage: createJSONStorage(() => zustandStorage),
      partialize: ({ set: _set, ...settings }) => settings,
      version: 2,
      // v1 tenía 'normal' en lugar de 'medium'.
      migrate: persisted => {
        const state = persisted as Record<string, unknown>;
        if (state.audioQuality === 'normal') {
          state.audioQuality = 'medium';
        }
        return state;
      },
    },
  ),
);
