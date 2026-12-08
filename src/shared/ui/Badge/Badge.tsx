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
  /**
   * brand: fondo rojo oscuro, texto en mayúsculas (EN VIVO).
   * neutral: fondo gris, texto normal (En pausa, géneros).
   * @default 'brand'
   */
  tone?: 'brand' | 'neutral';
  /** Color del punto y el texto. @default según `tone` */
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
  tone = 'brand',
  color = tone === 'brand' ? colors.text.brand : colors.text.secondary,
  withDot = false,
  style,
  ...rest
}: Props) {
  return (
    <View
      {...rest}
      style={[styles.base, tone === 'neutral' && styles.neutral, style]}
    >
      {withDot && <View style={[styles.dot, { backgroundColor: color }]} />}
      <Text
        style={[
          tone === 'brand' ? styles.label : styles.labelNeutral,
          { color },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    height: 24,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.bg.brandSubtle,
  },
  neutral: { backgroundColor: colors.bg.surfaceRaised },
  dot: { width: 6, height: 6, borderRadius: 3 },
  label: typography.overline,
  labelNeutral: typography.captionSemibold,
});
