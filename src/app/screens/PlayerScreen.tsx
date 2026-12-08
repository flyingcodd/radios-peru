import { useNavigation } from '@react-navigation/native';
import {
  ChevronDown,
  Heart,
  SkipBack,
  SkipForward,
  Timer,
  WifiOff,
} from 'lucide-react-native';
import { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFavoriteActions } from '../../features/favorites';
import {
  describeStream,
  PlayPauseButton,
  SleepTimerSheet,
  usePlayer,
  VolumeControl,
  type PlaybackStatus,
} from '../../features/player';
import { StationArtwork } from '../../features/stations';
import {
  colors,
  radius,
  shadows,
  spacing,
  typography,
} from '../../shared/config';
import { Badge, Glow, IconButton, Snackbar } from '../../shared/ui';

const COVER_SIZE = 296;

const STATUS_BADGE: Record<
  Exclude<PlaybackStatus, 'idle'>,
  { label: string; live: boolean }
> = {
  playing: { label: 'EN VIVO', live: true },
  loading: { label: 'Conectando…', live: false },
  paused: { label: 'En pausa', live: false },
  error: { label: 'Sin conexión', live: false },
};

// Reproductor completo (Figma: 11–14 · Reproductor). Se abre desde el
// MiniPlayer o al tocar una emisora. Vive en app/ porque combina player,
// favorites y stations.
export function PlayerScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [timerOpen, setTimerOpen] = useState(false);

  const player = usePlayer();
  const { isFavorite, toggle: toggleFavorite } = useFavoriteActions();
  const { station, status } = player;

  // Si se detiene la radio no hay nada que mostrar: se cierra.
  useEffect(() => {
    if (!station && navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [station, navigation]);

  if (!station || status === 'idle') {
    return <View style={styles.screen} />;
  }

  const coverSize = Math.min(COVER_SIZE, width - spacing['3xl'] * 2);
  const badge = STATUS_BADGE[status];
  const favorite = isFavorite(station.id);
  const subtitle = [station.tags[0], station.city].filter(Boolean).join(' · ');
  const stream = describeStream(station);
  const dimmed = status === 'loading' || status === 'error';

  return (
    <View style={styles.screen}>
      <Glow top={insets.top + 166} size={560} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top, paddingBottom: insets.bottom + 120 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <IconButton
            icon={ChevronDown}
            variant="ghost"
            accessibilityLabel="Cerrar reproductor"
            onPress={navigation.goBack}
          />
          <View style={styles.title}>
            <Text style={styles.titleOverline}>Reproduciendo desde</Text>
            <Text style={styles.titleCity} numberOfLines={1}>
              {station.city ? `${station.city}, Perú` : 'Perú'}
            </Text>
          </View>
          {/* Figma tiene un botón de ajustes aquí; se oculta hasta que haga
              algo propio. Este espacio mantiene el título centrado. */}
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.coverWrapper}>
          <StationArtwork
            station={station}
            size={coverSize}
            style={[styles.cover, dimmed && styles.coverDimmed]}
          />
        </View>

        <View style={styles.info}>
          <Badge
            label={badge.label}
            tone={badge.live ? 'brand' : 'neutral'}
            withDot={badge.live}
            style={styles.badge}
          />
          <Text style={styles.name} numberOfLines={2}>
            {station.name}
          </Text>
          {subtitle.length > 0 && (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>

        <View style={styles.controls}>
          <IconButton
            icon={Heart}
            variant="ghost"
            iconColor={favorite ? 'brand' : 'secondary'}
            filled={favorite}
            accessibilityLabel={
              favorite ? 'Quitar de favoritos' : 'Agregar a favoritos'
            }
            onPress={() => toggleFavorite(station)}
          />
          <IconButton
            icon={SkipBack}
            filled
            accessibilityLabel="Emisora anterior"
            disabled={!player.canSkip}
            onPress={player.previous}
          />
          <PlayPauseButton
            size={64}
            glow
            isPlaying={status === 'playing'}
            isLoading={status === 'loading'}
            onToggle={player.toggle}
          />
          <IconButton
            icon={SkipForward}
            filled
            accessibilityLabel="Emisora siguiente"
            disabled={!player.canSkip}
            onPress={player.next}
          />
          <IconButton
            icon={Timer}
            variant="ghost"
            iconColor={player.sleepTimer ? 'brand' : 'primary'}
            accessibilityLabel="Temporizador"
            onPress={() => setTimerOpen(true)}
          />
        </View>

        <View style={styles.volume}>
          <VolumeControl volume={player.volume} onChange={player.setVolume} />
        </View>
        {stream && <Text style={styles.stream}>{stream}</Text>}
      </ScrollView>

      {status === 'error' && (
        <Snackbar
          icon={WifiOff}
          title={
            player.errorMessage ? 'No se puede reproducir' : 'Sin conexión'
          }
          message={player.errorMessage ?? 'No se pudo cargar la emisora'}
          actionLabel="Reintentar"
          onAction={player.resume}
          style={[styles.snackbar, { bottom: insets.bottom + spacing.lg }]}
        />
      )}

      <SleepTimerSheet
        visible={timerOpen}
        onClose={() => setTimerOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg.app },
  content: { alignItems: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  headerSpacer: { width: 48 },
  title: { flex: 1, alignItems: 'center', gap: spacing['2xs'] },
  titleOverline: { ...typography.captionRegular, color: colors.text.tertiary },
  titleCity: { ...typography.bodyMediumSemibold, color: colors.text.primary },
  coverWrapper: { ...shadows.glowBrand, borderRadius: radius.xl },
  cover: { borderRadius: radius.xl },
  coverDimmed: { opacity: 0.45 },
  info: {
    alignSelf: 'stretch',
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: 28,
    paddingHorizontal: spacing.lg,
  },
  badge: { alignSelf: 'center' },
  name: { ...typography.h1, color: colors.text.primary, textAlign: 'center' },
  subtitle: {
    ...typography.bodyLarge,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing['2xl'],
  },
  volume: { alignSelf: 'stretch', paddingHorizontal: spacing['3xl'] },
  stream: {
    ...typography.captionRegular,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
  snackbar: { position: 'absolute', left: spacing.lg, right: spacing.lg },
});
