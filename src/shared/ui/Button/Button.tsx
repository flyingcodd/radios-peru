import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  Text,
  type ViewStyle,
} from 'react-native';
import { colors, radius, spacing, typography } from '../../config';

type Variant = 'primary' | 'secondary';

type Props = Omit<PressableProps, 'style' | 'children'> & {
  /** Texto del botón. */
  title: string;
  /** Estilo visual. @default 'primary' */
  variant?: Variant;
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
        pressed && pressedStyles[variant],
        disabled && styles.disabled,
        loading && styles.loading,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.text.onBrand} />
      ) : (
        <Text style={styles.label}>{title}</Text>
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
  disabled: { opacity: 0.5 },
  loading: { backgroundColor: colors.bg.surface },
  label: { ...typography.buttonMedium, color: colors.text.onBrand },
});

const pressedStyles = StyleSheet.create({
  primary: { backgroundColor: colors.brand.primaryPressed },
  secondary: { backgroundColor: colors.bg.surfacePressed },
});
