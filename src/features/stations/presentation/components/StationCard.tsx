import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, spacing, typography } from '../../../../shared/config';
import type { Station } from '../../domain/Station';
import { StationArtwork } from './StationArtwork';

type Props = {
  station: Station;
  onPress: (station: Station) => void;
  size?: number;
};

export function StationCard({ station, onPress, size = 140 }: Props) {
  const subtitle = [station.city, station.tags[0]].filter(Boolean).join(' · ');
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(station)}
      style={({ pressed }) => [
        styles.card,
        { width: size },
        pressed && styles.pressed,
      ]}
    >
      <StationArtwork station={station} size={size} />
      <Text style={styles.name} numberOfLines={1}>
        {station.name}
      </Text>
      {subtitle.length > 0 && (
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.xs },
  pressed: { opacity: 0.7, transform: [{ scale: 0.97 }] },
  name: {
    ...typography.bodyMediumSemibold,
    color: colors.text.primary,
    marginTop: spacing.sm,
  },
  subtitle: { ...typography.captionRegular, color: colors.text.secondary },
});
