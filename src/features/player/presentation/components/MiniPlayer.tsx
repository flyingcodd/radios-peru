import {
  AccessibilityInfo,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  colors,
  radius,
  shadows,
  spacing,
  typography,
} from '../../../../shared/config';
import { StationArtwork, type Station } from '../../../stations';
import type { PlaybackStatus } from '../../domain/PlaybackStatus';
import { PlayPauseButton } from './PlayPauseButton';

type Props = {
  station: Station | null;
  status: PlaybackStatus;
  /** Motivo concreto del error, si lo hay. */
  errorMessage?: string | null;
  onToggle: () => void;
  onPress?: () => void;
};

const STATUS_LABEL: Partial<Record<PlaybackStatus, string>> = {
  loading: 'Conectando…',
  paused: 'En pausa',
  error: 'No se pudo reproducir',
};

// Se monta una sola vez en TabNavigator, encima de la barra de tabs.
export function MiniPlayer({
  station,
  status,
  errorMessage,
  onToggle,
  onPress,
}: Props) {
  if (!station) {
    return null;
  }
  const label =
    (status === 'error' && errorMessage) ||
    STATUS_LABEL[status] ||
    ['En vivo', station.city].filter(Boolean).join(' · ');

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
        <Text
          style={[styles.status, status === 'error' && styles.statusError]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
      <PlayPauseButton
        isPlaying={status === 'playing' || status === 'loading'}
        onToggle={() => {
          onToggle();
          AccessibilityInfo.announceForAccessibility(
            status === 'playing'
              ? `Pausaste ${station.name}`
              : `Reproduciendo ${station.name}`,
          );
        }}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.bg.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border.default,
    ...shadows.player,
  },
  texts: { flex: 1, gap: 2 },
  name: { ...typography.bodyLargeMedium, color: colors.text.primary },
  status: { ...typography.captionSemibold, color: colors.state.live },
  statusError: { color: colors.text.secondary },
});
