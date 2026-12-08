import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../config';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

/**
 * Opción de una lista de selección única, con círculo tipo radio.
 *
 * @example
 * <OptionRow label="30 minutos" selected={value === 30} onPress={() => setValue(30)} />
 */
export function OptionRow({ label, selected, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected, checked: selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        selected ? styles.selected : styles.idle,
        pressed && !selected && styles.pressed,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <View style={styles.dot} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    height: 56,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  idle: {
    backgroundColor: colors.bg.surface,
    borderColor: colors.border.subtle,
  },
  selected: {
    backgroundColor: colors.bg.brandSubtle,
    borderColor: colors.brand.primary,
  },
  pressed: { backgroundColor: colors.bg.surfaceRaised },
  label: {
    ...typography.bodyLargeMedium,
    flex: 1,
    color: colors.text.primary,
  },
  // Figma: aro de 2 px; seleccionado, aro y punto de 12 px en color de marca.
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border.default,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: { borderColor: colors.brand.primary },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.brand.primary,
  },
});
