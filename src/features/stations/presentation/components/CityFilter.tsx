import { ScrollView, StyleSheet } from 'react-native';
import { spacing } from '../../../../shared/config';
import { Chip } from '../../../../shared/ui';
import { STATION_CITIES, type StationCity } from '../../domain/StationCity';

// Los textos son de la UI; el dominio solo conoce los ids.
export const CITY_LABELS: Record<StationCity, string> = {
  lima: 'Lima',
  arequipa: 'Arequipa',
  cusco: 'Cusco',
  trujillo: 'Trujillo',
  piura: 'Piura',
};

type Props = {
  value: StationCity;
  onChange: (city: StationCity) => void;
};

export function CityFilter({ value, onChange }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {STATION_CITIES.map(city => (
        <Chip
          key={city}
          label={CITY_LABELS[city]}
          selected={city === value}
          onPress={() => onChange(city)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.sm, paddingHorizontal: spacing.lg },
});
