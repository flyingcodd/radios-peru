import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  Text,
  type ViewStyle,
} from 'react-native';
import { colors, radius, shadows, spacing, typography } from '../../config';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'medium' | 'large';

type Props = Omit<PressableProps, 'style' | 'children'> & {
  /** Texto del botón. */
  title: string;
  /** Estilo visual. @default 'primary' */
  variant?: Variant;
  /** Tamaño. 'large' (52 px) es la acción principal de una pantalla. @default 'medium' */
  size?: Size;
  /** Muestra un spinner en lugar del texto y bloquea el toque. @default false */
  loading?: boolean;
  /**
   * Se suma a los estilos base (no los reemplaza).
   * Úsalo para ajustes de layout: margin, width, alignSelf, flex.
   */
  style?: StyleProp<ViewStyle>;
};

/**
 * Botón base de la app. Acepta todas las props de `Pressable`
 * (excepto `children`).
 *
 * @example
 * <Button title="Escuchar" onPress={play} loading={isBuffering} />
 */
export function Button({
  title,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  ...rest
}: Props) {
  const isDisabled = !!disabled || loading;

  return (
    <Pressable
      {...rest}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        size === 'large' && styles.large,
        size === 'large' && variant === 'primary' && styles.glow,
        pressed && pressedStyles[variant],
        disabled && styles.disabled,
        loading && styles.loading,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.text.onBrand} />
      ) : (
        <Text
          numberOfLines={1}
          textBreakStrategy="simple"
          maxFontSizeMultiplier={1.3}
          style={[
            styles.label,
            size === 'large' && styles.labelLarge,
            variant === 'ghost' && styles.labelGhost,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing['2xl'],
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: colors.brand.primary },
  secondary: { backgroundColor: colors.bg.surfaceRaised },
  // Figma: Ghost, sin fondo y texto de marca (acciones como "Cancelar").
  ghost: { height: 40, paddingVertical: 0, paddingHorizontal: spacing.xl },
  large: { height: 52, paddingVertical: 0 },
  glow: shadows.glowBrand,
  disabled: { opacity: 0.5 },
  loading: { backgroundColor: colors.bg.surface },
  label: { ...typography.buttonMedium, color: colors.text.onBrand },
  labelLarge: typography.buttonLarge,
  labelGhost: { color: colors.text.brand },
});

const pressedStyles = StyleSheet.create({
  primary: { backgroundColor: colors.brand.primaryPressed },
  secondary: { backgroundColor: colors.bg.surfacePressed },
  ghost: { opacity: 0.6 },
});
