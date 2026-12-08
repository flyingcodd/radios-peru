import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFavoriteActions } from '../../features/favorites';
import { usePlayer } from '../../features/player';
import {
  CITY_LABELS,
  CityFilter,
  GenreGrid,
  StationRow,
  useStationsByCity,
  useStationSearch,
  type Station,
  type StationCity,
} from '../../features/stations';
import { colors, spacing, typography } from '../../shared/config';
import { SearchBar, SectionHeader } from '../../shared/ui';
import { StationList } from '../components/StationList';
import type { ExploreStackParamList } from '../navigation/types';
import { useOpenStation } from '../navigation/useOpenStation';

// Tab "Explorar" (Figma: 05 · Explorar). Vive en app/ porque combina
// stations y player.
export function ExploreScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<ExploreStackParamList>>();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState<StationCity>('lima');

  const search = useStationSearch({ query });
  const byCity = useStationsByCity({ city });
  const { station: current, isPlaying } = usePlayer();
  const openStation = useOpenStation();
  const favorites = useFavoriteActions();

  const renderRows = (stations: Station[]) =>
    stations.map(station => (
      <StationRow
        key={station.id}
        station={station}
        onPress={item => openStation(item, stations)}
        isActive={station.id === current?.id}
        isPlaying={isPlaying}
        isFavorite={favorites.isFavorite(station.id)}
        onToggleFavorite={favorites.toggle}
      />
    ));

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.lg },
      ]}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      <View style={styles.padded}>
        <Text style={styles.title}>Explorar</Text>
      </View>

      <View style={styles.padded}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar emisoras o ciudades"
          accessibilityLabel="Buscar emisoras"
        />
      </View>

      {search.isActive ? (
        <View style={styles.section}>
          <SectionHeader title="Resultados" style={styles.padded} />
          <StationList
            stations={search.result.data}
            isLoading={search.isSearching && !search.result.data?.length}
            error={search.result.isError ? search.result.error : null}
            onRetry={() => {
              search.result.refetch().catch(() => {});
            }}
            emptyText={`No encontramos emisoras para "${query.trim()}"`}
            renderRows={renderRows}
          />
        </View>
      ) : (
        <>
          <CityFilter value={city} onChange={setCity} />

          <View style={[styles.section, styles.genres]}>
            <SectionHeader title="Géneros" />
            <GenreGrid
              onPress={genre => navigation.navigate('Genre', { genre })}
            />
          </View>

          <View style={styles.section}>
            <SectionHeader
              title={`Emisoras en ${CITY_LABELS[city]}`}
              style={styles.padded}
            />
            <StationList
              stations={byCity.data}
              isLoading={byCity.isPending}
              error={byCity.isError ? byCity.error : null}
              onRetry={() => {
                byCity.refetch().catch(() => {});
              }}
              emptyText={`Aún no tenemos emisoras de ${CITY_LABELS[city]}`}
              renderRows={renderRows}
            />
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.app },
  content: { gap: spacing.xl, paddingBottom: spacing['2xl'] },
  padded: { paddingHorizontal: spacing.lg },
  title: { ...typography.h1, color: colors.text.primary },
  section: { gap: spacing.sm },
  genres: { gap: spacing.md, paddingHorizontal: spacing.lg },
});
