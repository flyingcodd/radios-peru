import { useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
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
  type StationError,
} from '../../features/stations';
import { colors, spacing, typography } from '../../shared/config';
import { Button, SearchBar, SectionHeader } from '../../shared/ui';

// Tab "Explorar" (Figma: 05 · Explorar). Vive en app/ porque combina
// stations y player.
export function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState<StationCity>('lima');

  const search = useStationSearch({ query });
  const byCity = useStationsByCity({ city });
  const { station: current, isPlaying, play } = usePlayer();
  const favorites = useFavoriteActions();

  const renderRows = (stations: Station[]) =>
    stations.map(station => (
      <StationRow
        key={station.id}
        station={station}
        onPress={play}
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
            {/* TODO: navegar a la pantalla de género (Figma 08) cuando exista. */}
            <GenreGrid onPress={() => {}} />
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

// Lista con sus estados de carga, error y vacío.
function StationList({
  stations,
  isLoading,
  error,
  onRetry,
  emptyText,
  renderRows,
}: {
  stations: Station[] | undefined;
  isLoading: boolean;
  error: StationError | null;
  onRetry: () => void;
  emptyText: string;
  renderRows: (stations: Station[]) => ReactNode;
}) {
  if (isLoading) {
    return (
      <ActivityIndicator color={colors.brand.primary} style={styles.state} />
    );
  }
  if (error) {
    return (
      <View style={[styles.state, styles.stateBox]}>
        <Text style={styles.stateText}>
          {error.kind === 'network'
            ? 'Sin conexión. Revisa tu internet.'
            : 'El servicio de emisoras no responde.'}
        </Text>
        <Button title="Reintentar" onPress={onRetry} />
      </View>
    );
  }
  if (!stations?.length) {
    return <Text style={[styles.state, styles.stateText]}>{emptyText}</Text>;
  }
  return <View style={styles.rows}>{renderRows(stations)}</View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.app },
  content: { gap: spacing.xl, paddingBottom: spacing['2xl'] },
  padded: { paddingHorizontal: spacing.lg },
  title: { ...typography.h1, color: colors.text.primary },
  section: { gap: spacing.sm },
  genres: { gap: spacing.md, paddingHorizontal: spacing.lg },
  rows: { paddingHorizontal: spacing.lg },
  state: { marginTop: spacing.lg, paddingHorizontal: spacing.lg },
  stateBox: { alignItems: 'center', gap: spacing.md },
  stateText: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
