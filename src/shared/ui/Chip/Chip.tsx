import {
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  Text,
  type ViewStyle,
} from 'react-native';
import { colors, radius, spacing, typography } from '../../config';

type Props = Omit<PressableProps, 'style' | 'children'> & {
  /** Texto del chip. */
  label: string;
  /** Marca el chip como activo. @default false */
  selected?: boolean;
  /**
   * Se suma a los estilos base (no los reemplaza).
   * Úsalo para ajustes de layout: margin, alignSelf, flex.
   */
  style?: StyleProp<ViewStyle>;
};

/**
 * Opción seleccionable, por ejemplo un filtro de categoría.
 * Acepta todas las props de `Pressable` (excepto `children`).
 *
 * @example
 * <Chip label="Salsa" selected={active === 'salsa'} onPress={select} />
 */
export function Chip({
  label,
  selected = false,
  disabled = false,
  style,
  ...rest
}: Props) {
  return (
    <Pressable
      {...rest}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: !!disabled }}
      disabled={disabled}
      style={[
        styles.base,
        selected ? styles.selected : styles.idle,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 36,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
  },
  idle: {
    backgroundColor: colors.bg.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border.default,
  },
  selected: { backgroundColor: colors.brand.primary },
  disabled: { opacity: 0.5 },
  label: { ...typography.bodyMediumSemibold, color: colors.text.secondary },
  labelSelected: { color: colors.text.onBrand },
});
