import { createMMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware';

// Almacenamiento local de la app (MMKV v4: se crea con createMMKV, ya no
// con `new MMKV()`). Es síncrono, así que los stores persistidos están
// listos desde el primer render, sin pantalla de carga.
export const storage = createMMKV({ id: 'radios-peru' });

/** Adaptador para usar MMKV con el middleware `persist` de zustand. */
export const zustandStorage: StateStorage = {
  getItem: name => storage.getString(name) ?? null,
  setItem: (name, value) => storage.set(name, value),
  removeItem: name => {
    storage.remove(name);
  },
};
