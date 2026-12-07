import type { ReactNode } from 'react';
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
} from 'react-native';
import { colors } from '../../config';

type Variant = 'surface' | 'primary';

type Props = Omit<PressableProps, 'style' | 'children'> & {
  /** Ícono a mostrar. Llega como nodo para no atarse a una librería de íconos. */
  icon: ReactNode;
  /** Obligatorio: el botón no tiene texto visible. */
  accessibilityLabel: string;
  /** Diámetro del botón en px. @default 48 */
  size?: number;
  /** Estilo visual. @default 'surface' */
  variant?: Variant;
  /**
   * Se suma a los estilos base (no los reemplaza).
   * Úsalo para ajustes de layout: margin, alignSelf.
   */
  style?: StyleProp<ViewStyle>;
};

/**
 * Botón circular con un ícono. Acepta todas las props de `Pressable`
 * (excepto `children`).
 *
 * @example
 * <IconButton icon={<Play />} accessibilityLabel="Reproducir" onPress={play} />
 */
export function IconButton({
  icon,
  size = 48,
  variant = 'surface',
  disabled = false,
  style,
  ...rest
}: Props) {
  return (
    <Pressable
      {...rest}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        { width: size, height: size, borderRadius: size / 2 },
        pressed && pressedStyles[variant],
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  surface: { backgroundColor: colors.bg.surfaceRaised },
  primary: { backgroundColor: colors.brand.primary },
  disabled: { opacity: 0.5 },
});

const pressedStyles = StyleSheet.create({
  surface: { backgroundColor: colors.bg.surfacePressed },
  primary: { backgroundColor: colors.brand.primaryPressed },
});
