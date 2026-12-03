import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  colors,
  radius,
  shadows,
  spacing,
  typography,
} from '../../../../shared/config';
import { StationArtwork, type Station } from '../../../stations';
import { PlayPauseButton } from './PlayPauseButton';

type Props = {
  station: Station | null;
  isPlaying: boolean;
  onToggle: () => void;
  onPress?: () => void;
};

// Se monta una sola vez en TabNavigator, encima de la barra de tabs.
export function MiniPlayer({ station, isPlaying, onToggle, onPress }: Props) {
  if (!station) {
    return null;
  }
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.container}
    >
      <StationArtwork station={station} size={48} />
      <View style={styles.texts}>
        <Text style={styles.name} numberOfLines={1}>
          {station.name}
        </Text>
        <Text style={styles.status} numberOfLines={1}>
          {['En vivo', station.city].filter(Boolean).join(' · ')}
        </Text>
      </View>
      <PlayPauseButton isPlaying={isPlaying} onToggle={onToggle} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    marginHorizontal: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.bg.surfaceRaised,
    ...shadows.player,
  },
  texts: { flex: 1, gap: 2 },
  name: { ...typography.bodyLargeMedium, color: colors.text.primary },
  status: { ...typography.captionSemibold, color: colors.state.live },
});
