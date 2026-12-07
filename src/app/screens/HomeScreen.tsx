import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePlayer } from '../../features/player';
import {
  CategoryFilter,
  FeaturedStationCard,
  StationCarousel,
  useStationsByCategory,
  useTopStations,
  type Station,
  type StationCategory,
} from '../../features/stations';
import { colors, spacing, typography } from '../../shared/config';
import { getGreeting } from '../../shared/lib';
import { Button, IconButton, SectionHeader } from '../../shared/ui';
import type { TabParamList } from '../navigation/types';

// Pantalla Inicio: solo arma piezas de las features, no tiene lógica propia.
export function HomeScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState<StationCategory>('all');

  const top = useTopStations({ limit: 1 });
  const byCategory = useStationsByCategory({ category });
  const featured = top.data?.[0] ?? null;
  const popular = byCategory.data ?? [];

  const { play } = usePlayer();
  const handlePlay = (station: Station) => play(station);
  // TODO: navegar al detalle de la emisora.
  const handleOpenStation = (_station: Station) => {};
  const handleSearch = () => navigation.navigate('Explore');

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
          icon={<Text style={styles.searchIcon}>⌕</Text>}
          accessibilityLabel="Buscar emisoras"
          onPress={handleSearch}
        />
      </View>

      <Button
        title="hola"
        onPress={() => {}}
        accessibilityLabel="Hola"
        loading
      />
      {featured && (
        <View style={styles.padded}>
          <FeaturedStationCard station={featured} onPlay={handlePlay} />
        </View>
      )}

      <CategoryFilter value={category} onChange={setCategory} />

      <View style={styles.padded}>
        <SectionHeader
          title="Populares en Perú"
          actionLabel="Ver todo"
          onAction={handleSearch}
        />
      </View>
      <StationCarousel stations={popular} onPressStation={handleOpenStation} />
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
  searchIcon: { color: colors.icon.primary, fontSize: 22 },
  padded: { paddingHorizontal: spacing['2xl'] },
});
