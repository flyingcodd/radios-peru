import { ScrollView, StyleSheet } from 'react-native';
import { spacing } from '../../../../shared/config';
import { Chip } from '../../../../shared/ui';
import { FAVORITES_ORDERS, type FavoritesOrder } from '../../domain/Favorite';

const LABELS: Record<FavoritesOrder, string> = {
  saved: 'Todas',
  recent: 'Recientes',
  alphabetical: 'A–Z',
};

type Props = {
  value: FavoritesOrder;
  onChange: (order: FavoritesOrder) => void;
};

export function FavoritesOrderFilter({ value, onChange }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {FAVORITES_ORDERS.map(order => (
        <Chip
          key={order}
          label={LABELS[order]}
          selected={order === value}
          onPress={() => onChange(order)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.sm, paddingHorizontal: spacing.lg },
});
