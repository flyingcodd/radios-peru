import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import {
  useNavigation,
  type CompositeNavigationProp,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Search } from 'lucide-react-native';
import { useState } from 'react';
import {
  AccessibilityInfo,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFavoriteActions } from '../../features/favorites';
import { usePlayer, useRecentlyPlayedStore } from '../../features/player';
import {
  CategoryFilter,
  FeaturedStationCard,
  StationCarousel,
  StationRow,
  StationsErrorState,
  useStationsByCategory,
  useTopStations,
  type Station,
  type StationCategory,
} from '../../features/stations';
import { colors, radius, spacing, typography } from '../../shared/config';
import { getGreeting } from '../../shared/lib';
import { IconButton, SectionHeader, Skeleton } from '../../shared/ui';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { useOpenStation } from '../navigation/useOpenStation';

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
  // isPending = primera carga sin datos (el isLoading de RTK Query).
  // isPlaceholderData = cambió el chip y aún se muestra la lista anterior
  // (keepPreviousData); en ese caso también va el skeleton.
  const popularLoading = byCategory.isPending || byCategory.isPlaceholderData;
  // Solo se muestra el error si no hay nada que enseñar en su lugar.
  const topFailed = top.isError && !top.data;
  const popularFailed = byCategory.isError && !byCategory.data;
  const retry = () => {
    if (topFailed) {
      top.refetch().catch(() => {});
    }
    if (popularFailed) {
      byCategory.refetch().catch(() => {});
    }
  };
  const recent = useRecentlyPlayedStore(state => state.stations).slice(
    0,
    RECENT_LIMIT,
  );

  const { station: current, isPlaying, play, pause } = usePlayer();
  const { isFavorite, toggle: toggleFavorite } = useFavoriteActions();

  const openStation = useOpenStation();
  const goToExplore = () => navigation.navigate('Explore');

  // El botón del hero es play/pausa: no abre el reproductor.
  const featuredIsPlaying = isPlaying && current?.id === featured?.id;
  const handleFeatured = (station: Station) => {
    if (featuredIsPlaying) {
      pause();
      AccessibilityInfo.announceForAccessibility(`Pausaste ${station.name}`);
    } else {
      play(station, [station]);
      AccessibilityInfo.announceForAccessibility(
        `Reproduciendo ${station.name}`,
      );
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

      {topFailed || popularFailed ? (
        // Figma: 03 · Error al cargar emisoras (se mantiene el encabezado).
        <StationsErrorState
          onRetry={retry}
          retrying={top.isFetching || byCategory.isFetching}
        />
      ) : (
        <>
          {top.isPending ? (
            <View style={styles.padded}>
              <Skeleton width="100%" height={200} radius={radius.xl} />
            </View>
          ) : (
            featured && (
              <View style={styles.padded}>
                <FeaturedStationCard
                  station={featured}
                  isPlaying={featuredIsPlaying}
                  onPlay={handleFeatured}
                />
              </View>
            )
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
              loading={popularLoading}
              onPressStation={station => openStation(station, popular)}
            />
          </View>

          {recent.length > 0 && (
            <View style={styles.section}>
              <SectionHeader
                title="Continúa escuchando"
                style={styles.padded}
              />
              <View style={styles.rows}>
                {recent.map(station => (
                  <StationRow
                    key={station.id}
                    station={station}
                    onPress={item => openStation(item, recent)}
                    isActive={station.id === current?.id}
                    isPlaying={isPlaying}
                    isFavorite={isFavorite(station.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </View>
            </View>
          )}
        </>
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
