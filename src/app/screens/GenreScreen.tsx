import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFavoriteActions } from '../../features/favorites';
import { usePlayer } from '../../features/player';
import {
  filterByRegion,
  GenreBanner,
  GENRES,
  STATION_REGIONS,
  StationRow,
  useStationsByCategory,
  type Station,
  type StationRegion,
} from '../../features/stations';
import { colors, spacing, typography } from '../../shared/config';
import { Chip, IconButton } from '../../shared/ui';
import { StationList } from '../components/StationList';
import type { ExploreStackParamList } from '../navigation/types';
import { useOpenStation } from '../navigation/useOpenStation';

type Props = NativeStackScreenProps<ExploreStackParamList, 'Genre'>;

const REGION_LABELS: Record<StationRegion, string> = {
  all: 'Todas',
  lima: 'Lima',
  provinces: 'Provincias',
};

// Cuántas emisoras se piden del género.
const LIMIT = 50;

// Emisoras de un género (Figma: 08 · Género: Noticias). Se abre desde la
// cuadrícula de Explorar. Vive en app/ porque combina stations, player y
// favorites.
export function GenreScreen({ navigation, route }: Props) {
  const { genre } = route.params;
  const insets = useSafeAreaInsets();
  const [region, setRegion] = useState<StationRegion>('all');

  const query = useStationsByCategory({ category: genre, limit: LIMIT });
  const stations = query.data ? filterByRegion(query.data, region) : undefined;

  const { station: current, isPlaying } = usePlayer();
  const favorites = useFavoriteActions();
  const openStation = useOpenStation();

  const total = query.data?.length;
  const subtitle =
    total === undefined
      ? undefined
      : `${total === 1 ? '1 emisora' : `${total} emisoras`} · Perú`;

  const renderRows = (list: Station[]) =>
    list.map(item => (
      <StationRow
        key={item.id}
        station={item}
        onPress={pressed => openStation(pressed, list)}
        isActive={item.id === current?.id}
        isPlaying={isPlaying}
        isFavorite={favorites.isFavorite(item.id)}
        onToggleFavorite={favorites.toggle}
      />
    ));

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + spacing.sm },
      ]}
    >
      <View style={styles.header}>
        <IconButton
          icon={ChevronLeft}
          variant="ghost"
          accessibilityLabel="Volver a Explorar"
          onPress={navigation.goBack}
        />
        <Text style={styles.headerTitle}>Géneros</Text>
      </View>

      <View style={styles.padded}>
        <GenreBanner genre={genre} subtitle={subtitle} />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        {STATION_REGIONS.map(item => (
          <Chip
            key={item}
            label={REGION_LABELS[item]}
            selected={item === region}
            onPress={() => setRegion(item)}
          />
        ))}
      </ScrollView>

      <StationList
        stations={stations}
        isLoading={query.isPending}
        error={query.isError ? query.error : null}
        onRetry={() => {
          query.refetch().catch(() => {});
        }}
        emptyText={
          region === 'all'
            ? `Aún no tenemos emisoras de ${GENRES[genre].label.toLowerCase()}`
            : `No hay emisoras de ${GENRES[genre].label.toLowerCase()} en ${REGION_LABELS[region]}`
        }
        renderRows={renderRows}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.app },
  content: { gap: spacing.lg, paddingBottom: spacing['2xl'] },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingLeft: spacing.sm,
    paddingRight: spacing.lg,
  },
  headerTitle: { ...typography.bodyLargeMedium, color: colors.text.secondary },
  padded: { paddingHorizontal: spacing.lg },
  chips: { gap: spacing.sm, paddingHorizontal: spacing.lg },
});
