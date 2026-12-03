import { StyleSheet, Text } from 'react-native';
import { colors } from '../../../../shared/config';
import { IconButton } from '../../../../shared/ui';

type Props = {
  isPlaying: boolean;
  onToggle: () => void;
  size?: number;
};

export function PlayPauseButton({ isPlaying, onToggle, size = 48 }: Props) {
  return (
    <IconButton
      variant="primary"
      size={size}
      accessibilityLabel={isPlaying ? 'Pausar' : 'Reproducir'}
      onPress={onToggle}
      // TODO: cambiar los glifos por íconos reales.
      icon={<Text style={styles.icon}>{isPlaying ? '❚❚' : '▶'}</Text>}
    />
  );
}

const styles = StyleSheet.create({
  icon: { color: colors.icon.onBrand, fontSize: 16 },
});
