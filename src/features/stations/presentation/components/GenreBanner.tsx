import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../../../shared/config';
import type { StationGenre } from '../../domain/StationCategory';
import { GENRES } from '../genres';

type Props = {
  genre: StationGenre;
  /** Texto bajo el título, p. ej. "42 emisoras · Perú". */
  subtitle?: string;
};

// Figma: Banner de "08 · Género: Noticias" (node 15:1060).
export function GenreBanner({ genre, subtitle }: Props) {
  const { label, icon: Icon, gradient } = GENRES[genre];
  return (
    <View style={[styles.banner, { backgroundImage: gradient }]}>
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={1}>
          {label}
        </Text>
        {subtitle && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>
      <Icon color={colors.icon.onBrand} size={48} strokeWidth={1.5} />
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing['2xl'],
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
  texts: { flex: 1, gap: spacing.xs },
  title: { ...typography.h1, color: colors.text.onBrand },
  subtitle: {
    ...typography.bodyMedium,
    color: colors.text.onBrand,
    opacity: 0.85,
  },
});
