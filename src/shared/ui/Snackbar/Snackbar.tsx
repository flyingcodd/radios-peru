import type { LucideIcon } from 'lucide-react-native';
import {
  Pressable,
  type StyleProp,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';
import { colors, radius, shadows, spacing, typography } from '../../config';

type Props = {
  icon?: LucideIcon;
  title: string;
  message?: string;
  /** Texto del botón de la derecha, p. ej. "Reintentar". */
  actionLabel?: string;
  /** Sin esto, la acción no se muestra. */
  onAction?: () => void;
  /** Se suma a los estilos base. Úsalo para posicionarlo. */
  style?: StyleProp<ViewStyle>;
};

/**
 * Aviso flotante con una acción opcional (Figma: Snackbar).
 *
 * @example
 * <Snackbar icon={WifiOff} title="Sin conexión" actionLabel="Reintentar" onAction={retry} />
 */
export function Snackbar({
  icon: Icon,
  title,
  message,
  actionLabel,
  onAction,
  style,
}: Props) {
  return (
    <View accessibilityRole="alert" style={[styles.container, style]}>
      {Icon && <Icon size={24} color={colors.icon.brand} />}
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {message && (
          <Text style={styles.message} numberOfLines={2}>
            {message}
          </Text>
        )}
      </View>
      {actionLabel && onAction && (
        <Pressable
          accessibilityRole="button"
          hitSlop={spacing.sm}
          onPress={onAction}
        >
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.default,
    backgroundColor: colors.bg.surfaceRaised,
    ...shadows.card,
  },
  texts: { flex: 1, gap: spacing['2xs'] },
  title: { ...typography.bodyMediumSemibold, color: colors.text.primary },
  message: { ...typography.captionRegular, color: colors.text.secondary },
  action: { ...typography.bodyMediumSemibold, color: colors.text.brand },
});
