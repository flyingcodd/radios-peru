import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import { usePlayerStore } from '../../presentation/store/playerStore';
import { sleepTimerScheduler } from './sleepTimerScheduler';

/**
 * Programa el temporizador activo del store y llama a `onExpire` cuando
 * vence. Por si el aviso no llegara (proceso dormido, otro motivo), al volver
 * a la app se revisa la hora: si ya pasó, vence en ese momento.
 */
export function useSleepTimer(onExpire: () => void) {
  const endsAt = usePlayerStore(state => state.sleepTimer?.endsAt);
  const onExpireRef = useRef(onExpire);
  useEffect(() => {
    onExpireRef.current = onExpire;
  });

  useEffect(() => {
    if (endsAt === undefined) {
      return;
    }
    const expire = () => onExpireRef.current();
    sleepTimerScheduler.schedule(endsAt, expire);
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active' && Date.now() >= endsAt) {
        expire();
      }
    });
    return () => {
      sleepTimerScheduler.cancel();
      subscription.remove();
    };
  }, [endsAt]);
}
