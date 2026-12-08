import { NetInfoStateType, useNetInfo } from '@react-native-community/netinfo';
import { useEffect } from 'react';
import { usePlayerStore } from '../../features/player';
import { useSettingsStore } from '../../features/settings';

const MESSAGE = 'Solo con Wi-Fi: conéctate a una red Wi-Fi';

/**
 * Aplica el ajuste "Solo con Wi-Fi": si la radio intenta sonar con datos
 * móviles, la detiene y avisa en el mini player. Conecta settings y player
 * sin que se conozcan. No pinta nada.
 */
export function WifiOnlyGuard() {
  const wifiOnly = useSettingsStore(state => state.wifiOnly);
  const status = usePlayerStore(state => state.status);
  const block = usePlayerStore(state => state.block);
  const { type } = useNetInfo();

  const onCellular = type === NetInfoStateType.cellular;
  const isActive = status === 'loading' || status === 'playing';

  useEffect(() => {
    if (wifiOnly && onCellular && isActive) {
      block(MESSAGE);
    }
  }, [wifiOnly, onCellular, isActive, block]);

  return null;
}
