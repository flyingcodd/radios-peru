import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../config';

type Props = {
  icon: LucideIcon;
  /** @default colors.icon.primary */
  iconColor?: string;
  /** Ícono relleno (p. ej. el corazón de "Apoya el proyecto"). @default false */
  iconFilled?: boolean;
  title: string;
  subtitle?: string;
  /** Valor actual a la derecha, p. ej. "Alta". */
  value?: string;
  /**
   * Control al final de la fila, como `<Toggle />`. Si no se pasa, se
   * muestra la flecha (la fila abre otra pantalla).
   */
  accessory?: ReactNode;
  /** Sin esto la fila no es tocable. */
  onPress?: () => void;
};

/**
 * Fila de la pantalla de ajustes. Va dentro de `SettingsGroup`.
 *
 * @example
 * <SettingsRow icon={Timer} title="Temporizador" onPress={openTimer} />
 * <SettingsRow icon={Wifi} title="Solo con Wi-Fi" accessory={<Toggle ... />} />
 */
export function SettingsRow({
  icon: Icon,
  iconColor = colors.icon.primary,
  iconFilled = false,
  title,
  subtitle,
  value,
  accessory,
  onPress,
}: Props) {
  const content = (
    <>
      <View style={styles.iconWrap}>
        <Icon
          color={iconColor}
          fill={iconFilled ? iconColor : 'none'}
          size={20}
        />
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>
      {value && <Text style={styles.value}>{value}</Text>}
      {accessory === undefined ? (
        <ChevronRight color={colors.icon.secondary} size={20} />
      ) : (
        accessory
      )}
    </>
  );

  if (!onPress) {
    return <View style={styles.row}>{content}</View>;
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[title, value].filter(Boolean).join(', ')}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  pressed: { backgroundColor: colors.bg.surfacePressed },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.bg.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1, gap: spacing['2xs'] },
  title: { ...typography.bodyLargeMedium, color: colors.text.primary },
  subtitle: { ...typography.captionRegular, color: colors.text.secondary },
  value: { ...typography.bodyMedium, color: colors.text.secondary },
});
