import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  FavoritesEmptyState,
  FavoritesOrderFilter,
  useFavoriteActions,
  useFavorites,
  type FavoritesOrder,
} from '../../features/favorites';
import { usePlayer } from '../../features/player';
import { StationRow } from '../../features/stations';
import { colors, spacing, typography } from '../../shared/config';
import type { TabParamList } from '../navigation/types';
import { useOpenStation } from '../navigation/useOpenStation';

// Tab "Favoritos" (Figma: 09 · Favoritos y 10 · Favoritos vacío).
// Vive en app/ porque combina favorites, stations y player.
export function FavoritesScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();
  const insets = useSafeAreaInsets();
  const [order, setOrder] = useState<FavoritesOrder>('saved');

  const { stations, count } = useFavorites(order);
  const { toggle } = useFavoriteActions();
  const { station: current, isPlaying } = usePlayer();
  const openStation = useOpenStation();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.lg },
      ]}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Favoritos</Text>
        <Text style={styles.subtitle}>{countLabel(count)}</Text>
      </View>

      {count === 0 ? (
        <FavoritesEmptyState onExplore={() => navigation.navigate('Explore')} />
      ) : (
        <>
          <FavoritesOrderFilter value={order} onChange={setOrder} />
          <View style={styles.rows}>
            {stations.map(station => (
              <StationRow
                key={station.id}
                station={station}
                onPress={item => openStation(item, stations)}
                isActive={station.id === current?.id}
                isPlaying={isPlaying}
                isFavorite
                onToggleFavorite={toggle}
              />
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
}

function countLabel(count: number): string {
  if (count === 0) {
    return 'Aún sin emisoras guardadas';
  }
  return count === 1 ? '1 emisora guardada' : `${count} emisoras guardadas`;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.app },
  content: { gap: spacing.lg, paddingBottom: spacing['2xl'] },
  header: { gap: spacing.xs, paddingHorizontal: spacing.lg },
  title: { ...typography.h1, color: colors.text.primary },
  subtitle: { ...typography.bodyMedium, color: colors.text.secondary },
  rows: { paddingHorizontal: spacing.lg },
});
