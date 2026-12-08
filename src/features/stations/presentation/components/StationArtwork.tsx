import {
  Image,
  type ImageStyle,
  type StyleProp,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, fontFamily, radius } from '../../../../shared/config';
import type { Station } from '../../domain/Station';

type Props = {
  station: Station;
  size?: number;
  /** Se suma a los estilos base. Úsalo para cambiar el radio o la opacidad. */
  style?: StyleProp<ImageStyle>;
};

// Colores de las portadas sin logo. No son tokens del design system.
const PALETTE = [
  '#3B5BDB',
  '#D6336C',
  '#7048E8',
  '#E8590C',
  '#0CA678',
  '#C2255C',
];
const SKIP_WORDS = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'y']);

// "RPP Noticias" -> "RPP", "Ritmo Romántica" -> "RR", "Radio Nacional del Perú" -> "RN"
export function getStationInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  const first = words[0] ?? '';
  if (first.length <= 4 && first === first.toUpperCase()) {
    return first;
  }
  return words
    .filter(word => !SKIP_WORDS.has(word.toLowerCase()))
    .slice(0, 2)
    .map(word => word[0]?.toUpperCase() ?? '')
    .join('');
}

function colorFor(id: string): string {
  let hash = 0;
  for (const char of id) {
    hash = (hash * 31 + char.charCodeAt(0)) % 1_000_003;
  }
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

// En tamaños chicos (filas, mini player) las iniciales van más grandes en
// proporción, como en Figma: 56 px -> 16, 48 px -> 14. En la portada del
// reproductor (296 px) Figma usa 34.
const initialsSize = (size: number) =>
  Math.min(34, Math.round(size * (size <= 64 ? 0.29 : 0.18)));

// Logo de la emisora, o un cuadro de color con sus iniciales si no tiene logo.
export function StationArtwork({ station, size = 140, style }: Props) {
  const box = { width: size, height: size };
  if (station.logoUrl) {
    return (
      <Image
        source={{ uri: station.logoUrl }}
        style={[styles.base, box, style]}
      />
    );
  }
  return (
    <View
      style={[
        styles.base,
        box,
        { backgroundColor: colorFor(station.id) },
        style,
      ]}
    >
      <Text style={[styles.initials, { fontSize: initialsSize(size) }]}>
        {getStationInitials(station.name)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { color: colors.text.onBrand, fontFamily: fontFamily.bold },
});
