import { StyleSheet, View } from 'react-native';
import { spacing } from '../../../../shared/config';
import { BottomSheet, OptionRow } from '../../../../shared/ui';
import { AUDIO_QUALITIES, type AudioQuality } from '../../domain/Settings';

/** Texto corto para la fila de Ajustes. */
export const AUDIO_QUALITY_SHORT_LABELS: Record<AudioQuality, string> = {
  auto: 'Automática',
  high: 'Alta',
  medium: 'Media',
  low: 'Baja',
};

const LABELS: Record<AudioQuality, string> = {
  auto: 'Automática',
  high: 'Alta · 128 kbps',
  medium: 'Media · 64 kbps',
  low: 'Baja · 32 kbps',
};

type Props = {
  visible: boolean;
  value: AudioQuality;
  onChange: (quality: AudioQuality) => void;
  onClose: () => void;
};

// Figma: 16 · Calidad de audio. Elegir una opción la aplica y cierra.
export function AudioQualitySheet({
  visible,
  value,
  onChange,
  onClose,
}: Props) {
  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Calidad de audio"
      subtitle="Una calidad menor usa menos datos móviles."
    >
      <View style={styles.options}>
        {AUDIO_QUALITIES.map(quality => (
          <OptionRow
            key={quality}
            label={LABELS[quality]}
            selected={quality === value}
            onPress={() => {
              onChange(quality);
              onClose();
            }}
          />
        ))}
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  options: { gap: spacing.sm },
});
