import {
  Pressable,
  type StyleProp,
  StyleSheet,
  Text,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import { colors, typography } from '../../config';

type Props = Omit<ViewProps, 'style' | 'children'> & {
  /** Título de la sección. */
  title: string;
  /** Texto de la acción de la derecha, por ejemplo "Ver todo". */
  actionLabel?: string;
  /** Se llama al tocar la acción. Sin esto, la acción no se muestra. */
  onAction?: () => void;
  /**
   * Se suma a los estilos base (no los reemplaza).
   * Úsalo para ajustes de layout: margin, padding.
   */
  style?: StyleProp<ViewStyle>;
};

/**
 * Título de sección con una acción opcional a la derecha.
 * Acepta todas las props de `View` (excepto `children`).
 *
 * @example
 * <SectionHeader title="Populares" actionLabel="Ver todo" onAction={openAll} />
 */
export function SectionHeader({
  title,
  actionLabel,
  onAction,
  style,
  ...rest
}: Props) {
  return (
    <View {...rest} style={[styles.row, style]}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {actionLabel && onAction && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          onPress={onAction}
        >
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { ...typography.h2, color: colors.text.primary },
  action: { ...typography.bodyMediumSemibold, color: colors.text.brand },
});
