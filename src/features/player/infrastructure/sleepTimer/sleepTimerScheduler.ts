import NativeSleepTimer, { type Spec } from './native/NativeSleepTimer';

/** Avisa una sola vez cuando llega `endsAt`. Programar de nuevo reemplaza al anterior. */
export type SleepTimerScheduler = {
  schedule: (endsAt: number, onFire: () => void) => void;
  cancel: () => void;
};

const delayUntil = (endsAt: number) => Math.max(0, endsAt - Date.now());

// Android: el tiempo lo cuenta el módulo nativo. Los setTimeout de JS se
// congelan en Android cuando la app pasa a segundo plano (con la pantalla
// apagada el temporizador nunca vencería).
function createNativeScheduler(native: Spec): SleepTimerScheduler {
  let pending: (() => void) | null = null;
  native.onFire(() => {
    const onFire = pending;
    pending = null;
    onFire?.();
  });
  return {
    schedule: (endsAt, onFire) => {
      pending = onFire;
      native.start(delayUntil(endsAt));
    },
    cancel: () => {
      pending = null;
      native.cancel();
    },
  };
}

// iOS y tests: setTimeout alcanza (iOS lo mantiene en segundo plano).
function createTimeoutScheduler(): SleepTimerScheduler {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  const cancel = () => {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
  };
  return {
    schedule: (endsAt, onFire) => {
      cancel();
      timeout = setTimeout(() => {
        timeout = null;
        onFire();
      }, delayUntil(endsAt));
    },
    cancel,
  };
}

export const sleepTimerScheduler: SleepTimerScheduler = NativeSleepTimer
  ? createNativeScheduler(NativeSleepTimer)
  : createTimeoutScheduler();
