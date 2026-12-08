import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import {
  useNavigation,
  type CompositeNavigationProp,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Search } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFavoriteActions } from '../../features/favorites';
import { usePlayer, useRecentlyPlayedStore } from '../../features/player';
import {
  CategoryFilter,
  FeaturedStationCard,
  StationCarousel,
  StationRow,
  useStationsByCategory,
  useTopStations,
  type Station,
  type StationCategory,
} from '../../features/stations';
import { colors, spacing, typography } from '../../shared/config';
import { getGreeting } from '../../shared/lib';
import { IconButton, SectionHeader } from '../../shared/ui';
import type { RootStackParamList, TabParamList } from '../navigation/types';

type HomeNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

/** Cuántas emisoras recientes se muestran en "Continúa escuchando". */
const RECENT_LIMIT = 3;

// Pantalla Inicio (Figma: 04 · Inicio). Vive en app/ porque combina
// stations, player y favorites; no tiene lógica propia.
export function HomeScreen() {
  const navigation = useNavigation<HomeNavigation>();
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState<StationCategory>('all');

  const top = useTopStations({ limit: 1 });
  const byCategory = useStationsByCategory({ category });
  const featured = top.data?.[0] ?? null;
  const popular = byCategory.data ?? [];
  const recent = useRecentlyPlayedStore(state => state.stations).slice(
    0,
    RECENT_LIMIT,
  );

  const { station: current, isPlaying, play, pause } = usePlayer();
  const { isFavorite, toggle: toggleFavorite } = useFavoriteActions();

  const goToExplore = () => navigation.navigate('Explore');

  // Tocar una emisora la pone a sonar y abre el reproductor. La lista de la
  // que viene es la cola de anterior/siguiente.
  const openStation = (queue: Station[]) => (station: Station) => {
    play(station, queue);
    navigation.navigate('Player');
  };

  // El botón del hero es play/pausa: no abre el reproductor.
  const featuredIsPlaying = isPlaying && current?.id === featured?.id;
  const handleFeatured = (station: Station) => {
    if (featuredIsPlaying) {
      pause();
    } else {
      play(station, [station]);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.lg },
      ]}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{getGreeting()}</Text>
          <Text style={styles.title}>Escucha el Perú</Text>
        </View>
        <IconButton
          icon={Search}
          accessibilityLabel="Buscar emisoras"
          onPress={goToExplore}
        />
      </View>

      {featured && (
        <View style={styles.padded}>
          <FeaturedStationCard
            station={featured}
            isPlaying={featuredIsPlaying}
            onPlay={handleFeatured}
          />
        </View>
      )}

      <CategoryFilter value={category} onChange={setCategory} />

      <View style={styles.section}>
        <SectionHeader
          title="Populares en Perú"
          actionLabel="Ver todo"
          onAction={goToExplore}
          style={styles.padded}
        />
        <StationCarousel
          stations={popular}
          onPressStation={openStation(popular)}
        />
      </View>

      {recent.length > 0 && (
        <View style={styles.section}>
          <SectionHeader title="Continúa escuchando" style={styles.padded} />
          <View style={styles.rows}>
            {recent.map(station => (
              <StationRow
                key={station.id}
                station={station}
                onPress={openStation(recent)}
                isActive={station.id === current?.id}
                isPlaying={isPlaying}
                isFavorite={isFavorite(station.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.app },
  content: { gap: spacing['2xl'], paddingVertical: spacing['2xl'] },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing['2xl'],
  },
  greeting: { ...typography.bodyMedium, color: colors.text.secondary },
  title: { ...typography.h1, color: colors.text.primary },
  padded: { paddingHorizontal: spacing['2xl'] },
  section: { gap: spacing.md },
  // La fila ya trae 12 px de padding interno.
  rows: { paddingHorizontal: spacing.md },
});
