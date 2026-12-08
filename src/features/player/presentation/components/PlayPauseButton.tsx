import { Pause, Play } from 'lucide-react-native';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { colors, shadows } from '../../../../shared/config';
import { IconButton } from '../../../../shared/ui';

type Props = {
  isPlaying: boolean;
  /** Conectando: muestra un spinner (Figma: 13 · Reproductor cargando). */
  isLoading?: boolean;
  onToggle: () => void;
  size?: number;
  /** Sombra roja de "acción principal" (la del reproductor). @default false */
  glow?: boolean;
};

export function PlayPauseButton({
  isPlaying,
  isLoading = false,
  onToggle,
  size = 48,
  glow = false,
}: Props) {
  const glowStyle = glow ? shadows.glowBrand : undefined;
  if (isLoading) {
    // Tocarlo mientras conecta cancela (pausa), igual que el botón de pausa.
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Conectando. Toca para cancelar"
        onPress={onToggle}
        style={({ pressed }) => [
          styles.loading,
          { width: size, height: size, borderRadius: size / 2 },
          pressed && styles.pressed,
          glowStyle,
        ]}
      >
        <ActivityIndicator color={colors.icon.onBrand} />
      </Pressable>
    );
  }
  return (
    <IconButton
      variant="primary"
      size={size}
      accessibilityLabel={isPlaying ? 'Pausar' : 'Reproducir'}
      onPress={onToggle}
      icon={isPlaying ? Pause : Play}
      filled={size > 48}
      style={glowStyle}
    />
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand.primary,
  },
  pressed: { backgroundColor: colors.brand.primaryPressed },
});
