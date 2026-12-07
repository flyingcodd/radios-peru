import {
  type StyleProp,
  StyleSheet,
  Text,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import { colors, radius, spacing, typography } from '../../config';

type Props = Omit<ViewProps, 'style' | 'children'> & {
  /** Texto de la etiqueta, por ejemplo "EN VIVO". */
  label: string;
  /** Color del borde, el punto y el texto. @default colors.state.live */
  color?: string;
  /** Muestra un punto antes del texto. @default false */
  withDot?: boolean;
  /**
   * Se suma a los estilos base (no los reemplaza).
   * Úsalo para ajustes de layout: margin, alignSelf.
   */
  style?: StyleProp<ViewStyle>;
};

/**
 * Etiqueta corta de estado. Acepta todas las props de `View`
 * (excepto `children`).
 *
 * @example
 * <Badge label="EN VIVO" withDot />
 */
export function Badge({
  label,
  color = colors.state.live,
  withDot = false,
  style,
  ...rest
}: Props) {
  return (
    <View {...rest} style={[styles.base, { borderColor: color }, style]}>
      {withDot && <View style={[styles.dot, { backgroundColor: color }]} />}
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  label: typography.overline,
});
