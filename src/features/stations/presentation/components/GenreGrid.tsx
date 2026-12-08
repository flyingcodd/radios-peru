import {
  Compass,
  Music,
  Newspaper,
  Trophy,
  type LucideIcon,
} from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../../../shared/config';
import type { StationCategory } from '../../domain/StationCategory';

type Genre = Exclude<StationCategory, 'all'>;

// Figma: GenreTile (node 10:123). Degradados propios de cada género.
const GENRES: Record<
  Genre,
  { label: string; icon: LucideIcon; gradient: string }
> = {
  news: {
    label: 'Noticias',
    icon: Newspaper,
    gradient: 'linear-gradient(151deg, #F25469 0%, #B8203A 71%)',
  },
  music: {
    label: 'Música',
    icon: Music,
    gradient: 'linear-gradient(151deg, #A56BFF 0%, #5B2DB3 71%)',
  },
  sports: {
    label: 'Deportes',
    icon: Trophy,
    gradient: 'linear-gradient(151deg, #3DD68C 0%, #1B8C5A 71%)',
  },
  culture: {
    label: 'Cultura',
    icon: Compass,
    gradient: 'linear-gradient(151deg, #E8A02E 0%, #B87414 71%)',
  },
};

const ORDER: Genre[] = ['news', 'music', 'sports', 'culture'];

type Props = {
  onPress: (genre: Genre) => void;
};

/** Cuadrícula de géneros de 2 columnas. */
export function GenreGrid({ onPress }: Props) {
  return (
    <View style={styles.grid}>
      {ORDER.map(genre => {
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
