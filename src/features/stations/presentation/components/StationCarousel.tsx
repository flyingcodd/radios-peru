import { FlatList, StyleSheet } from 'react-native';
import { spacing } from '../../../../shared/config';
import type { Station } from '../../domain/Station';
import { StationCard } from './StationCard';

type Props = {
  stations: Station[];
  onPressStation: (station: Station) => void;
};

export function StationCarousel({ stations, onPressStation }: Props) {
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

const styles = StyleSheet.create({
  content: { gap: spacing.lg, paddingHorizontal: spacing['2xl'] },
});
