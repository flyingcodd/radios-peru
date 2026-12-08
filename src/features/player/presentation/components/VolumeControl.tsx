import { Volume1, Volume2 } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../../../shared/config';
import { Slider } from '../../../../shared/ui';

type Props = {
  volume: number;
  onChange: (volume: number) => void;
};

// Figma: VolumeSlider (node 9:216). Es el volumen de la app, no el del sistema.
export function VolumeControl({ volume, onChange }: Props) {
  return (
    <View style={styles.row}>
      <Volume1 size={20} color={colors.icon.secondary} />
      <Slider
        value={volume}
        onChange={onChange}
        accessibilityLabel="Volumen"
        style={styles.slider}
      />
      <Volume2 size={24} color={colors.icon.secondary} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    height: 32,
  },
  slider: { flex: 1 },
});
