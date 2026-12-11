import { Heart } from 'lucide-react-native';
import {
  AccessibilityInfo,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, radius, spacing, typography } from '../../../../shared/config';
import { Equalizer } from '../../../../shared/ui';
import type { Station } from '../../domain/Station';
import { StationArtwork } from './StationArtwork';

type Props = {
  station: Station;
  onPress: (station: Station) => void;
  /** Es la emisora cargada en el reproductor. */
  isActive?: boolean;
  /**
   * El reproductor está sonando. Con `isActive`, la fila pasa al estado
   * Playing de Figma (resaltada + ecualizador); en pausa queda en Default.
   */
  isPlaying?: boolean;
  isFavorite?: boolean;
  /** Sin esto no se muestra el corazón. */
  onToggleFavorite?: (station: Station) => void;
};

// Figma: StationRow (node 8:60).
export function StationRow({
  station,
  onPress,
  isActive = false,
  isPlaying = false,
  isFavorite = false,
  onToggleFavorite,
}: Props) {
  const meta = [station.city, station.tags[0]].filter(Boolean).join(' · ');
  const playing = isActive && isPlaying;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Reproducir ${station.name}`}
      onPress={() => onPress(station)}
      style={({ pressed }) => [
        styles.row,
        playing && styles.active,
        pressed && styles.pressed,
      ]}
    >
      <StationArtwork station={station} size={56} />
      <View style={styles.info}>
        <Text
          style={[styles.name, playing && styles.nameActive]}
          numberOfLines={1}
        >
          {station.name}
        </Text>
        {meta.length > 0 && (
          <Text style={styles.meta} numberOfLines={1}>
            {meta}
          </Text>
        )}
      </View>
      {playing && <Equalizer size={20} />}
      {onToggleFavorite && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'
          }
          hitSlop={spacing.sm}
          onPress={() => {
            AccessibilityInfo.announceForAccessibility(
              isFavorite
                ? `Quitaste ${station.name} de favoritos`
                : `Agregaste ${station.name} a favoritos`,
            );
            onToggleFavorite(station);
          }}
        >
          <Heart
            size={24}
            color={isFavorite ? colors.icon.brand : colors.icon.secondary}
            fill={isFavorite ? colors.icon.brand : 'none'}
          />
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    // Borde transparente para que la fila no salte de tamaño al activarse.
    borderWidth: 1,
    borderColor: 'transparent',
  },
  active: {
    backgroundColor: colors.bg.surfaceRaised,
    borderColor: colors.border.default,
  },
  pressed: { backgroundColor: colors.bg.surfacePressed },
  info: { flex: 1, gap: spacing['2xs'] },
  name: { ...typography.bodyLargeMedium, color: colors.text.primary },
  nameActive: { color: colors.text.brand },
  meta: { ...typography.captionRegular, color: colors.text.secondary },
});
