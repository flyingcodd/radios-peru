import { Pause, Play } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, radius, spacing, typography } from '../../../../shared/config';
import { Badge, IconButton } from '../../../../shared/ui';
import type { Station } from '../../domain/Station';

type Props = {
  station: Station;
  isLive?: boolean;
  /** Esta emisora está sonando: el botón muestra pausa. */
  isPlaying?: boolean;
  // Lo conecta la pantalla con el reproductor: stations no depende de player.
  // Se llama tanto para reproducir como para pausar (según `isPlaying`).
  onPlay: (station: Station) => void;
};

// Figma: HeroCard (node 8:69).
export function FeaturedStationCard({
  station,
  isLive = true,
  isPlaying = false,
  onPlay,
}: Props) {
  const subtitle = [station.tags[0], station.city].filter(Boolean).join(' · ');
  return (
    <View style={styles.card}>
      <Ring size={170} style={styles.ringSmall} />
      <Ring size={260} style={styles.ringLarge} />

      {isLive && <Badge label="EN VIVO" withDot />}
      <View style={styles.footer}>
        <View
          style={styles.texts}
          accessible
          accessibilityRole="text"
          accessibilityLabel={
            station.name + (subtitle.length > 0 ? `, ${subtitle}` : '')
          }
        >
          <Text style={styles.name} numberOfLines={2}>
            {station.name}
          </Text>
          {subtitle.length > 0 && (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
        <IconButton
          icon={isPlaying ? Pause : Play}
          filled
          accessibilityLabel={
            isPlaying ? `Pausar ${station.name}` : `Reproducir ${station.name}`
          }
          onPress={() => onPlay(station)}
          size={64}
        />
      </View>
    </View>
  );
}

// Aros decorativos de la esquina superior derecha (blanco al 14 %, trazo 2).
function Ring({ size, style }: { size: number; style: object }) {
  const r = size / 2;
  return (
    <Svg
      width={size}
      height={size}
      style={[styles.ring, style]}
      pointerEvents="none"
    >
      <Circle
        cx={r}
        cy={r}
        r={r - 1}
        stroke="white"
        strokeWidth={2}
        strokeOpacity={0.14}
        fill="none"
      />
    </Svg>
  );
}

// Posiciones de Figma (tarjeta de 358 px) ancladas a la derecha para que
// se mantengan en cualquier ancho de pantalla.
const CARD_WIDTH_IN_FIGMA = 358;

const styles = StyleSheet.create({
  card: {
    height: 200,
    padding: spacing.xl,
    borderRadius: radius.xl,
    overflow: 'hidden',
    justifyContent: 'space-between',
    // Degradado nativo de RN (nueva arquitectura), sin librerías extra.
    backgroundImage:
      'linear-gradient(143.3deg, rgb(199, 41, 69) 0%, rgb(90, 22, 36) 39.3%, rgb(24, 27, 35) 71.4%)',
  },
  ring: { position: 'absolute' },
  ringSmall: { top: -45, right: CARD_WIDTH_IN_FIGMA - 215 - 170 },
  ringLarge: { top: -90, right: CARD_WIDTH_IN_FIGMA - 170 - 260 },
  footer: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md },
  texts: { flex: 1, gap: spacing.xs },
  name: { ...typography.h1, color: colors.text.onBrand },
  subtitle: {
    ...typography.bodyMedium,
    color: colors.text.onBrand,
    opacity: 0.8,
  },
});
