import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../../../shared/config';
import type { StationGenre } from '../../domain/StationCategory';
import { GENRE_ORDER, GENRES } from '../genres';

type Props = {
  onPress: (genre: StationGenre) => void;
};

/** Cuadrícula de géneros de 2 columnas. */
export function GenreGrid({ onPress }: Props) {
  return (
    <View style={styles.grid}>
      {GENRE_ORDER.map(genre => {
        const { label, icon: Icon, gradient } = GENRES[genre];
        return (
          <Pressable
            key={genre}
            accessibilityRole="button"
            accessibilityLabel={label}
            onPress={() => onPress(genre)}
            style={({ pressed }) => [
              styles.tile,
              { backgroundImage: gradient },
              pressed && styles.pressed,
            ]}
          >
            <Icon color={colors.icon.onBrand} size={24} />
            <Text style={styles.label}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: {
    // Dos columnas: la mitad del ancho menos la mitad del gap.
    flexBasis: '48%',
    flexGrow: 1,
    height: 96,
    padding: spacing.lg,
    borderRadius: radius.lg,
    justifyContent: 'space-between',
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  label: { ...typography.bodyMediumSemibold, color: colors.text.onBrand },
});
