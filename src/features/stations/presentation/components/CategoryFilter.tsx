import { ScrollView, StyleSheet } from 'react-native';
import { spacing } from '../../../../shared/config';
import { Chip } from '../../../../shared/ui';
import {
  STATION_CATEGORIES,
  type StationCategory,
} from '../../domain/StationCategory';

// Los textos son de la UI; el dominio solo conoce los ids.
const LABELS: Record<StationCategory, string> = {
  all: 'Todas',
  news: 'Noticias',
  music: 'Música',
  sports: 'Deportes',
  culture: 'Cultura',
};

type Props = {
  value: StationCategory;
  onChange: (category: StationCategory) => void;
};

export function CategoryFilter({ value, onChange }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {STATION_CATEGORIES.map(category => (
        <Chip
          key={category}
          label={LABELS[category]}
          selected={category === value}
          onPress={() => onChange(category)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.sm, paddingHorizontal: spacing['2xl'] },
});
