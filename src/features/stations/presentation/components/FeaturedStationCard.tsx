import { StyleSheet, Text, View } from 'react-native';
import {
  colors,
  radius,
  shadows,
  spacing,
  typography,
} from '../../../../shared/config';
import { Badge, IconButton } from '../../../../shared/ui';
import type { Station } from '../../domain/Station';

type Props = {
  station: Station;
  isLive?: boolean;
  // Lo conecta la pantalla con el caso de uso PlayStation: stations no depende de player.
  onPlay: (station: Station) => void;
};

export function FeaturedStationCard({ station, isLive = true, onPlay }: Props) {
  const subtitle = [station.tags[0], station.city].filter(Boolean).join(' · ');
  return (
    <View style={styles.card}>
      {isLive && <Badge label="EN VIVO" withDot />}
      <View style={styles.footer}>
        <View style={styles.texts}>
          <Text style={styles.name} numberOfLines={2}>
            {station.name}
          </Text>
          {subtitle.length > 0 && (
            <Text style={styles.subtitle}>{subtitle}</Text>
          )}
        </View>
        <IconButton
          // TODO: cambiar el glifo por un ícono real cuando se elija librería de íconos.
          icon={<Text style={styles.playIcon}>▶</Text>}
          accessibilityLabel={`Reproducir ${station.name}`}
          onPress={() => onPlay(station)}
          size={56}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    // TODO: el diseño usa degradado; requiere react-native-linear-gradient o similar.
    backgroundColor: colors.brand.primary,
    borderRadius: radius.xl,
    padding: spacing['2xl'],
    ...shadows.glowBrand,
    minHeight: 180,
    justifyContent: 'space-between',
  },
  footer: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md },
  texts: { flex: 1, gap: spacing.xs },
  name: { ...typography.h1, color: colors.text.onBrand },
  subtitle: {
    ...typography.bodyMedium,
    color: colors.text.onBrand,
    opacity: 0.8,
  },
  playIcon: { color: colors.icon.onBrand, fontSize: 22 },
});
