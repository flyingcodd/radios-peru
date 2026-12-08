import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '../../../../shared/config';
import { BottomSheet, Button, OptionRow } from '../../../../shared/ui';
import {
  SLEEP_TIMER_OPTIONS,
  type SleepTimerOption,
} from '../../domain/SleepTimer';
import { usePlayerStore } from '../store/playerStore';

export const SLEEP_TIMER_LABELS: Record<`${SleepTimerOption}`, string> = {
  '15': '15 minutos',
  '30': '30 minutos',
  '45': '45 minutos',
  '60': '1 hora',
  'end-of-hour': 'Al terminar la hora',
};

type Props = {
  visible: boolean;
  onClose: () => void;
};

// Figma: 15 · Temporizador.
export function SleepTimerSheet({ visible, onClose }: Props) {
  const active = usePlayerStore(state => state.sleepTimer);
  const start = usePlayerStore(state => state.startSleepTimer);
  const cancel = usePlayerStore(state => state.cancelSleepTimer);
  const [selected, setSelected] = useState<SleepTimerOption>(30);

  // Al abrir, marca la opción del temporizador activo (si hay).
  useEffect(() => {
    if (visible) {
      setSelected(active?.option ?? 30);
    }
  }, [visible, active?.option]);

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Temporizador"
      subtitle="La radio se detendrá automáticamente."
    >
      <View style={styles.options}>
        {SLEEP_TIMER_OPTIONS.map(option => (
          <OptionRow
            key={option}
            label={SLEEP_TIMER_LABELS[`${option}`]}
            selected={option === selected}
            onPress={() => setSelected(option)}
          />
        ))}
      </View>
      <View style={styles.actions}>
        <Button
          title="Activar temporizador"
          size="large"
          style={styles.fullWidth}
          onPress={() => {
            start(selected);
            onClose();
          }}
        />
        <Button
          // Con un temporizador activo, la acción secundaria lo apaga.
          title={active ? 'Desactivar temporizador' : 'Cancelar'}
          variant="ghost"
          // Mismo alto y ancho que la acción principal: sin fondo se ve
          // igual de discreto, pero es mucho más fácil de tocar.
          size="large"
          style={styles.fullWidth}
          onPress={() => {
            if (active) {
              cancel();
            }
            onClose();
          }}
        />
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  options: { gap: spacing.sm },
  actions: { alignItems: 'center', gap: spacing.xs, paddingTop: spacing.sm },
  fullWidth: { alignSelf: 'stretch' },
});
