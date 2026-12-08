import type { LucideIcon } from 'lucide-react-native';
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
} from 'react-native';
import { colors } from '../../config';

type Variant = 'surface' | 'primary' | 'ghost';
type IconColor = keyof typeof colors.icon;

type Props = Omit<PressableProps, 'style' | 'children'> & {
  /** Componente de ícono de Lucide, ej. `Play`, `Search`. */
  icon: LucideIcon;
  /** Color del ícono, de `colors.icon`. @default según `variant` */
  iconColor?: IconColor;
  /** Obligatorio: el botón no tiene texto visible. */
  accessibilityLabel: string;
  /** Rellena el ícono con su color (p. ej. play sólido). @default false */
  filled?: boolean;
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
 * import { Play } from 'lucide-react-native';
 * <IconButton icon={Play} accessibilityLabel="Reproducir" onPress={play} />
 */
export function IconButton({
  icon: Icon,
  iconColor,
  filled = false,
  size = 48,
  variant = 'surface',
  disabled = false,
  style,
  ...rest
}: Props) {
  const color = colors.icon[iconColor ?? defaultIconColor[variant]];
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
      <Icon
        color={color}
        fill={filled ? color : 'none'}
        size={Math.round(size * 0.45)}
      />
    </Pressable>
  );
}

const defaultIconColor: Record<Variant, IconColor> = {
  surface: 'primary',
  primary: 'onBrand',
  ghost: 'primary',
};

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  surface: { backgroundColor: colors.bg.surfaceRaised },
  primary: { backgroundColor: colors.brand.primary },
  // Sin fondo, p. ej. la flecha atrás de un encabezado.
  ghost: { backgroundColor: 'transparent' },
  disabled: { opacity: 0.5 },
});

const pressedStyles = StyleSheet.create({
  surface: { backgroundColor: colors.bg.surfacePressed },
  primary: { backgroundColor: colors.brand.primaryPressed },
  ghost: { backgroundColor: colors.bg.surfacePressed },
});
