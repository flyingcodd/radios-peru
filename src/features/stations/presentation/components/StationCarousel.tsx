import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { radius, spacing } from '../../../../shared/config';
import { Skeleton } from '../../../../shared/ui';
import type { Station } from '../../domain/Station';
import { StationCard } from './StationCard';

type Props = {
  stations: Station[];
  onPressStation: (station: Station) => void;
  /** Muestra tarjetas skeleton en lugar de las emisoras. @default false */
  loading?: boolean;
};

/** Lado de la portada de StationCard (su `size` por defecto). */
const CARD_SIZE = 140;
const SKELETON_CARDS = 3;

export function StationCarousel({
  stations,
  onPressStation,
  loading = false,
}: Props) {
  if (loading) {
    return (
      <ScrollView
        horizontal
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
        accessibilityLabel="Cargando emisoras"
      >
        {Array.from({ length: SKELETON_CARDS }, (_, i) => (
          <StationCardSkeleton key={i} />
        ))}
      </ScrollView>
    );
  }
  return (
    <FlatList
      horizontal
      data={stations}
      keyExtractor={station => station.id}
      renderItem={({ item }) => (
        <StationCard station={item} onPress={onPressStation} />
      )}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    />
  );
}

// Mismas medidas que StationCard para que nada salte al llegar los datos:
// cada barra va centrada en el alto de línea de su texto (20 y 16 px).
function StationCardSkeleton() {
  return (
    <View style={styles.card}>
      <Skeleton width={CARD_SIZE} height={CARD_SIZE} radius={radius.md} />
      <Skeleton width={110} height={14} style={styles.name} />
      <Skeleton width={80} height={12} style={styles.meta} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.lg, paddingHorizontal: spacing['2xl'] },
  card: { width: CARD_SIZE, gap: spacing.xs },
  name: { marginTop: spacing.sm + 3, marginBottom: 3 },
  meta: { marginVertical: 2 },
});
